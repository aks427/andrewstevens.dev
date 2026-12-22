---
title: 'My Thoughts on Mobile Cross-Platform Going Into 2027'
date: '2026-12-21'
---

I've been building cross-platform mobile applications since the early days of smartphones. Going into 2027, AI is changing how teams think about cross-platform mobile, and a lot of companies are moving back to native. I want to look back at how I've built mobile apps over the years to help explain why I don't think the answer is always going all native.

## HTML5 and PhoneGap

When Apple originally launched the iPhone, there was no App Store, and they promoted HTML5 web apps as the way to build apps. Once the App Store took off, though, web apps became a threat to their cut of purchases, so Apple stopped investing in them and kept strict restrictions in place. PhoneGap was built as a response to that, letting you wrap an HTML5 web app to ship on the App Store with access to missing device APIs.

Around that time, at the first startup I worked at, we needed to port an existing Windows Mobile app to iOS and Android with a very small team. Building with HTML5 seemed like a smart way to support both platforms and bet on the web improving, though we didn't realize yet that Apple was going to hold it back.

We built the app using PhoneGap and the Sencha Touch JavaScript framework (famous for having team members dress in Jedi-style robes outside Apple's WWDC in 2010). That combination worked really well for us and let us launch and grow our product.

## Moving to Xamarin and C#

Around 2013 it became obvious to our team that performance and native API limitations were holding us back with HTML5, so we evaluated other options.

Windows 8 and Windows Phone 8 had recently come out, and we were interested in supporting them as well. We decided to do a complete rewrite using Xamarin and C#. Xamarin let us share all of our business logic between apps while having separate UI layers, each written in C# against the platform-specific APIs. You would write UIKit and Android UI code in C#, and it worked well. Because the C# core stayed the same, I was even able to migrate to UWP seamlessly when it came out.

Over the years we experimented with Xamarin.Forms, which used XAML that translated to native controls, but we found it slow and difficult to control the UI with.

Eventually it became clear that our Xamarin implementation was aging and needed an upgrade, so I ran a bunch of experiments with different frameworks.

In 2020, I spent months rewriting our entire app in React Native, but in the end the lack of multithreading in JavaScript made it unviable for us. Using native modules could have solved it, but our small team would have had to port and maintain a lot of existing code in languages we weren't familiar with. We had a lot of complex business logic, including a PDF generator and a custom calculation engine, and both relied on shared packages that our server code also used.

I also prototyped MAUI (the successor to Xamarin.Forms) after its initial release and tried Uno Platform, but neither was polished or fast enough for what we needed. I ended up choosing a compromise that brought us full circle: Blazor and MAUI together. By that point, browser rendering was way better than in the PhoneGap days, and we weren't stuck running JavaScript inside a WebView. Everything still ran in C# with full multithreading and native platform access, using the WebView strictly as a rendering layer while our app core stayed the same. It's an interesting hybrid that worked great for us, even if it didn't feel completely native.

## React Native, Flutter, and Kotlin Multiplatform

I moved on to a different company and project, where in 2024 we did a successful rewrite of an aging and buggy native iOS app using React Native. The team had been working on an Android app for a few years and had a web app with almost all of the same functionality. We were able to consolidate all three teams and share a lot of code between web and mobile. We still needed some native module code, and we chose Kotlin Multiplatform for it. Unlike my earlier project, this app was more about syncing and displaying data than heavy local computation, though it still had to download quite a bit of data. The lack of multithreading in JavaScript was still a challenge, but with careful tuning we got performance to an acceptable level.

My next project was rewriting a medical device app that heavily used Bluetooth Low Energy (BLE). In 2025 we spent six months building an extensive, functioning proof of concept using Flutter.

We then did another proof of concept using Kotlin Multiplatform along with Compose Multiplatform. Comparing the two, we decided KMP was much more future-proof and gave us a lot more control. It also depended a lot less on third-party libraries, which matters when you're building a medical device. The `expect`/`actual` functionality in KMP was one of the main deciding factors. Being able to share more of the BLE integration between platforms and keep the majority of the code in Kotlin was much better than dealing with Dart plugins and platform channels.

## AI and the Move Back to Native

In the second half of 2026, a lot of companies started migrating away from cross-platform mobile frameworks to completely native apps. AI models got to the point where a lot of the friction that used to drive teams to cross-platform went away.

Compose Multiplatform worked pretty well on iOS, but the UI never felt completely native. We also had concerns about accessibility and future-proofing, especially with things like side tabs on the iPhone Duo. With UIs being so much easier to build now, we decided it made more sense to build a completely native iOS UI in SwiftUI. Funny enough, that brought us back to an improved version of the architecture I liked with Xamarin over a decade earlier. With Xamarin we only shared the business logic and still had separate UI logic on each platform, whereas now we can share both the business logic and the UI logic while keeping the UI itself native.

## Where to Draw the Line

With AI making native development easier, it's fair to ask whether you should just build two separate apps. The main question I'd ask is which parts of the app are actually expensive to maintain and test twice.

Most mobile apps roughly break down into three layers: the UI rendering itself (SwiftUI and Jetpack Compose), the UI logic and state (ViewModels, screen states, and transitions), and the business logic underneath (calculations, offline storage, BLE and hardware protocols, or code shared with a server).

It can be tempting to only share the bottom business logic layer and write native ViewModels separately on iOS and Android. In practice, that still leaves you duplicating a lot of stateful code, like screen state machines, validation, error handling, and all of the unit tests around them. It also makes the boundary between Kotlin and Swift wider, since Swift ends up talking directly to lower-level services instead of just consuming state.

With how good AI tools have gotten, writing the UI rendering layer twice is a lot easier than it used to be, as long as you have good validation in place. This works best when the UI layer is just a function of state.

What I've been doing is modeling our UI states as sealed Kotlin types in KMP and exposing them as native Swift enums using [Swift Export](https://kotlinlang.org/docs/native-swift-export.html). Because Swift switches over those enums are exhaustive, adding a new state in Kotlin will break the iOS build until SwiftUI handles it. From there, we define a shared set of preview states in KMP that both Jetpack Compose and SwiftUI render. On Android I'm using [Roborazzi](https://github.com/takahirom/roborazzi) to generate snapshots for those Compose previews, alongside SwiftUI previews on iOS. Because the state types are sealed, we can create previews for every possible state variation and have AI inspect the screenshots and previews to make sure both platforms stay in sync.

One nice benefit of owning both native UI layers is that matching screens becomes a choice instead of a constraint. We can keep screens consistent across iOS and Android where it makes sense, while still diverging natively for platform conventions, accessibility like VoiceOver and Dynamic Type, or new form factors like the iPhone Duo, without fighting a cross-platform renderer.

```mermaid
flowchart TD
    subgraph KMP["Shared KMP Core"]
        BL["Business Logic & Platform APIs (expect/actual)"]
        VM["UI Logic & ViewModels"]
        ST["Sealed Kotlin UI States"]
        BL --> VM --> ST
    end

    ST -->|"Direct Kotlin"| AND_UI["Jetpack Compose UI"]
    ST -->|"Swift Export (Swift Enums)"| IOS_UI["SwiftUI"]
```

The lower layers with the business logic, state machines, and hardware protocols like BLE are still expensive to maintain and test twice. Even if AI can generate the code quickly on both platforms, you still have to worry about subtle bugs and the two apps slowly drifting apart over time.

That isn't to say this approach is free. Maintaining two UI layers still means coordinating changes across both platforms, paying for macOS CI runners to build Xcode previews and tests, and dealing with the fact that Swift Export is still maturing and needs some thin wrapper code on iOS. For the right app, though, those trade-offs are much easier to live with than maintaining two separate copies of the core logic or fighting a shared UI engine.

## Regulated Environments

This becomes an even bigger deal if you're working in a regulated environment, like a medical device app.

In those projects, the business logic and UI logic are the sensitive parts of the codebase. On top of writing the code, you also need proper requirements tracing and verification to prove that the app behaves the way it's supposed to.

If you have to implement, trace, and verify all of that logic twice across iOS and Android, you're adding a lot of extra complexity. AI might help you write the code faster, but it doesn't make duplicating your verification work or auditing two separate implementations any more appealing. Keeping the business logic and UI state in one shared, traced KMP codebase avoids having to verify those state machines and device protocols twice. You still have to review and verify the native UI layer itself since what shows up on screen matters for safety, and having preview snapshots for every state makes it much easier to produce repeatable visual evidence for both platforms.

## What Happens to Cross-Platform Frameworks?

With so many companies migrating away from cross-platform frameworks to native apps, it's easy to wonder if cross-platform frameworks are going to stall out and stop innovating.

I actually think the opposite might happen. AI makes building cross-platform frameworks a lot easier too, so we'll probably see ones that are more performant than ever. You can already see that with something like [NitroUI](https://nitro-ui.com/), which runs React and TypeScript directly on the main thread alongside native views so scrolling, text input, and gestures update synchronously in the same frame, or [Lynx](https://lynxjs.org/), which pairs web technologies like JavaScript and CSS with native rendering and a multithreaded architecture.

Even so, I think frameworks that draw their own UI, like Compose Multiplatform and Flutter, will always be at a disadvantage. I'm not as bullish on them as I am on an improved React Native or frameworks like NitroUI and Lynx, since those actually render native UI and can keep up with the platforms more easily. They act as a UI abstraction instead of redrawing everything themselves and bypassing the platform.

Big companies like Shopify that historically championed frameworks like React Native probably won't be the ones driving adoption going forward, but cross-platform frameworks might still make the most sense for smaller teams, or for products that want to share a lot of code with a web app.

## Finding the Right Balance

Going into 2027, there isn't a single right answer. It really comes down to a risk and reward balance for the specific app you're building.

What I'm most excited about right now is keeping the UI native while sharing the business and UI logic with KMP. I had a lot of success sharing a core with native UIs originally in Xamarin, and I've missed that over the years. Modern Kotlin Multiplatform with Swift Export gives us that back in an even better way now that we can share the UI logic too.

After more than fifteen years of building mobile apps with almost every cross-platform tool that's come out, I don't think cross-platform is going away. We're just getting better at figuring out which parts are actually worth sharing.
