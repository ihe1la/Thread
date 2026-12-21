---
name: Bug class proposal
about: Propose a new intentional, toggleable vulnerability for the lab
title: "[bug class] "
labels: ["bug-class", "enhancement"]
assignees: ""
---

## Bug class
<!-- e.g. IDOR, CSRF, XXE, SSTI, JWT alg confusion -->

## Where it would live
<!-- Endpoint / component, and which existing code it touches -->

## Toggle
<!-- New security_toggles column or existing one? Safe default? -->

## Repro sketch
<!-- Seeded account, toggle state, exact request/steps, expected signal -->

## Fixed version
<!-- How the defended code path works, in 2-3 sentences -->

## Why it fits Thread
<!-- CTF / workshop / scanner-training value; anything it must NOT do
     (no host escape, no public-network exposure, no real secrets) -->
