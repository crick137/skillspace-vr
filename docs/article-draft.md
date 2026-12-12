# SkillSpace VR: A Browser-Based 3D Training Room for Students Without Headsets

*By Wang Jiahao, a second-year virtual reality technology student at a vocational college in Taiyuan, China. Category: Social Good.*

## Overview

SkillSpace VR is a browser-based 3D training room for vocational students who study virtual reality but do not own a VR headset. It runs in an ordinary web browser and lets a learner walk through a small virtual workshop, complete a safety inspection, and receive a shareable transcript of the result. The design includes six to eight safety-inspection checkpoints, such as checking protective equipment, identifying blocked exits, and spotting unsafe storage. After finishing, the student can share the transcript link with a teacher or classmate. [TODO: insert the deployed Amplify URL after deployment is confirmed.] [TODO: add final screenshots of the training room and transcript page.]

I built it with React, Vite, and Three.js, and I plan to host the static site on AWS Amplify in Tokyo using the Basic plan. The goal is modest: one focused scene, clear instructions, and a result that is easy to review.

## The Problem and Its Value

In my major, we learn immersion, spatial interaction, and safety procedures, but access to headsets and dedicated training rooms is limited. A student may understand a safety rule in a textbook yet struggle to recognise the same hazard in a physical space. Practising in a real workshop also requires supervision, scheduling, and equipment, and repeating an exercise may not be possible immediately.

SkillSpace VR offers repeatable, low-cost practice. A student opens a link, enters the 3D room, and works through each checkpoint at their own pace. Mistakes become feedback rather than a safety risk. The transcript turns practice into evidence a teacher can inspect: completed checkpoints, wrong answers, and where another attempt is needed. That is why this is a Social Good project. It does not replace certified training; it makes safety awareness available to students who cannot each be given a headset.

## My Aha Moment

My aha moment came when I stopped asking, “How can I imitate a headset in a browser?” and started asking, “What learning action must the student perform?” The answer was not realistic hand tracking or a huge environment. It was noticing, deciding, and explaining. A learner must find a hazard, choose the correct response, and understand why it matters. Once I framed the project around those actions, the design became clearer. Simple mouse and keyboard controls were acceptable. Clear markers, readable text, and immediate feedback mattered more than visual spectacle. That shift also made the project achievable for one student: I could build a complete learning loop instead of chasing features that required hardware I do not have.

## A Tip and Community Resource

My tip is to design the smallest complete loop first: enter, act, receive feedback, and share the result. Test that loop before adding rooms or effects. I also recommend keeping checkpoint content separate from the 3D scene, so others can review safety questions without reading rendering code.

For community learning, the Three.js examples and documentation are a practical starting point for scene structure, cameras, lighting, and interaction patterns. [TODO: add the exact Three.js documentation or example links used in the final version.] Changing one variable at a time in a small official example taught me more than copying a large template I could not explain.

## What I Learned and What Comes Next

I learned that accessibility is a technical decision, not final polish. Choosing the browser, keeping the scene lightweight, and avoiding headset-only controls shaped every part of the project. I also learned to separate the 3D room, the checkpoint logic, and the transcript, which makes debugging easier and leaves room for new topics.

Next, I want to verify the checkpoint flow, test the transcript link, and ask classmates to try it. [TODO: record classmate feedback only after real testing.] Future versions could add scenarios, Chinese and English options, and teacher-reviewed checkpoints. I will not claim learning improvements without real user evidence.

## App Running Cost

The planned running cost is $0 on the Amplify Basic plan, with no other AWS services used. SkillSpace VR is a static React and Vite site with client-side Three.js rendering, so it needs no database, server, or paid API. [TODO: confirm the final Amplify plan and region in the deployment screenshot before submission.]
