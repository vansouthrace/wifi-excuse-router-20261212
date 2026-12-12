# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![Rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/vansouthrace/wifi-excuse-router-20261212/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![Reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/vansouthrace/wifi-excuse-router-20261212/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

A one-line entry for the make.fun bounty "The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping": the router explains itself, in its own voice.

> I dropped because your neighbour's microwave screamed on my frequency, so I played dead until the burrito was done.

## Why it works

The excuse is told in the router's own first-person voice, grounded in a concrete technical truth: microwaves really do interfere with 2.4 GHz Wi-Fi. "Screamed on my frequency" gives the router a personality, and the twist — it was not broken, it was playing dead until the burrito finished — is sharp, original, and quotable aloud.

## How to run

```sh
node main.ts
```

This writes the excuse to `/output/entry.txt` (UTF-8, within the 1-200 character gate; the program throws if the line ever exceeds the cap or stops being a single line).
