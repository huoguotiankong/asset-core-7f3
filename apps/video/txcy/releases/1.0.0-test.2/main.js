// 溏心次元 · 海阔视界本地核心
(function(){
 var fallback='https://fjo.txcycm.buzz',base=origin(getItem('txcy.domain',''))||fallback,empty='hiker://empty',ns='txcy.',color='#CA416E';
 var ua='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36';
 var icons={"grid":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAH20lEQVR4nO2d93IURxDG53EcD5ztcyYsIigAkshBgZwRIucjSHKQ/9dDOKwFzgkn4AABQhw5B0lO+wBX49qt7Xbv+Ea6O7rBhvmqvhf4fVdzs90z0+qDpYECdy75C/3+4j8jv7foD/S7C39Hv7PgN3RH8yC6vWkA3dbYj97fcDfyvvl30Hvn3UbvmXsLnZlzE7179g30rlnX0TtnXou8Y8ZV9PbpV9Dbpl1Gb62/hN5SdxG9ufYCetPU85E3TjmH3jA5h15fcxbdWt2HXld1Bt1S2YteO+l05DUTT6FXTziJXjW+J7KD/wDhYwAO/oOBv7LihOKE77U3DWTaGvv9tsb+XFtjf7C/4W5+f8NdvW/+HfTeebfRe+beQmfm3ETvnn0DvWvWdfTOmdci75hxFb19+hX0tmmX0VvrL6G31F1Eb669gN409XzkjVPOoTdMzqHX15wNnV9fczZore7LtVb3+a3VfZl1VWc8DviJAMqEn25vGuhqbxoI2psGdFtjPzoE/xDAj9xa3YdeV3UGHLRU9na1VPamy4WPAZQBP93RPOiH0MGPGHzdUtmLXjvptL920ul0qfBXjDuuyoHf2dE8qB18hB95zcRToTtLgY8BFAk/1dE8mHXwrfAjr55wMrt6wslUMfCjAIqE73U0DwYO/rDwwcGq8T3ecPCXe8dUsfDzDn7R8PWq8T2h82EIQ8HHAIZZdtwvv3T4kVdWnAhWVpxI2eBHAQzzh+vW/PLhg7M2+MvGZpXb7cjC1yvGHQ/dWQg+BmDZ5zv4PPAjL/eOpU34S8ccVbYvXPeRxQs/tG/CTwRglBccfF74kZeNzaYpfAzAKKx1Ofgi8EN3UfhLRh9Rhaqaj2Jh7X7A10vHHA0o/EQApKTs4MvAB3sAHwMgzZSMgy8KXy8ZfSQD8BePOqzMTpbv4IvCD+0D/EQAcQsx5+CLwg+dA/gYAOnhBg6+KHy9eNThAOAvevtXZTbQH4Ye7n8Zfug8wE8EEJ9ecPBl4UcG+BgAOToiAp9bNvjcEoKPASx86xdlntsR+eVzy/bL55YQfA3wMQByaEpk2eGWbdnhlhB8DfCjAIwTayJrPrdsaz63hOBjAAve/FmZxwVF/nC5ZfvD5ZYQfA3wMQByVlNkt8Mt226HW0LwNcCPAjAOyopsNbll22pySwg+BtD8xk/KPKUsss/nlm2fzy0h+BrgYwDkiLjIRxa3bB9Z3BKCrwF+0+s/KvN8vsgXLrdsX7jcEoKvAX4igPhihEh5gVu28gK3hOBrgI8BkJspIrUdbtlqO9wSgo8BNL52SJnXgkQKa9yyFda4JQRfA/xEAPF9LJGqJrdsVU1uCcHXAB8DIBfiRErK3LKVlLklBB8DaHj1B2XeRhSp53PLVs/nlhB8DfATAcTXQEWaKdyyNVO4JQRfA3wMgNzDFelkccvWyeKWEHwMYH76e2VeghZpI3LL1kbklhB8DfATAcQ30EV6uNyy9XC5JQRfA3wMgFz/dw10uWUH4GMA8175TplvLzj48vA1wMcAyMMXDr48fA3wowCMV0ccfHn4GMDcl79V5pMvDr48fA3wMQDy3o6DLw9fA/woAOOxIxH43LLB55YQfAxgzkvfKPOlKZFfPrdsv3xuCcHXAB8DIM98iSw73LItO9wSgq8B/uwXv1bmG2siaz63bGs+t4Tga4CfCCB+3E7kD5dbtj9cbgnB1wAfAyCvC4rsdrhl2+1wSwg+BjDrha+U+bSjyFaTW7atJreE4GuAnwggflNTZJ/PLds+n1tC8DXAxwDIo6YiH1ncsn1kcUsIPgYw8/kvlfmirMgXLrdsX7jcEoKvAX4igPgpX5HyArds5QVuCcHXAB8DIG8pi9R2uGWr7XBLCD4GMOO5L5T5kLVIYY1btsIat4Tga4CfCCB+RVykqsktW1WTW0LwNcDHAMgT7iIlZW7ZSsrcEoKPAUx/9nNlvp8vUs/nlq2ezy0h+BrgYwBkeIFIM4VbtmYKt4Tga4AfBWBMjhDpZHHL1snilhB8DGDaM58pc2yHSBuRW7Y2IreE4GuAjwGQmSkiPVxu2Xq43BKCrwF+FIAxsMY10OWWHYCPAdSPPKjMaUF5B18cfh7gYwBkVFPg4IvCDx0A/LoRB5Q5Jyvn4IvC1/UjD+YAfiKAeECZ7+CLwg/tA3wMgEyIyzj4ovB13YgDGYBfm+pW5ng+z8EXhR/aA/iJAMhsxMDBF4MfUPgYgDGYssvBF4EfuovCn/r0p6rQVNC0gy8CX9emutMUfiIAYyqo7+Czw/dN+BhAgZGsaQefFT7++in8KU/5aqh5uJ0OPhv8zkLwEwFY5uFmHfx7hp+1wccAhhhGnIoHUzr45cEPalPdKRv8yU9+ooqZBO3Fgykd/NLg52tT3d5Q8DGAIiZBe/FgSge/+F/+sPCjAEoYw52KB1M6+MOv+UMuO+CaJz5WJc9AjwdTOvgl7nYKwccASpmBHk8FTcezER38fz6yCu7zh4IfBVAGfDqSNR2P5wseQfhBXNv5V3mhWPjVj3+k7gW+MgZTevGQMj8e1RTEA2v+7/DzcRsxFzdTMmZJuVz4GAADfEXH89E5WXRgDZ0cQZ9wp28p00dN6euC9Jkv+t4OffiC3kCnV0HpnSx6OYKeUqbHBem5HdpAp50sDvhVj32oHPwHCD8RgIN//+GH/htARk7BFMe9bAAAAABJRU5ErkJggg==","rank":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHi0lEQVR4nO2d1XYcRxCG+1WCsgMbpjXTWGYUS8awmWSZYc2SosDlJnmFwFh2mMn2mmV5zQySQvMAezpn+nRVejq7Wprpiu2uc/5bXXz/ntFMd1X9zJv/HgP9Pe9d1F9z3xH6c87bqD9md6B+n/UWqq+pHdXb2IbqaWhF3a7fI3SrbjfqZu0u1I2anajr1TtQ16q2o67O3Ia6MiMhdHn6VtSlaVtQF6duRl2Ysgl1fvJG1LlJG1BnJ64XOjNhHSo9fi3q9Lg1qO7KFtSpsatRXU4z6uSYVUInRq9EHR+1AnVs5HIhC58QPhpg4dPAPzpiGQsTvtPb2JboaWh1expa0z0Nrd7t+j2Z2/V7+K263aibtbtQN2p2oq5X70Bdq9qOujpzG+rKjITQ5elbUZembUFdnLoZdWHKJtT5yRtR5yZtQJ2duF7ozIR1qPT4tajT49b4ypwet8brrmxJd1e2uN2VLYlTY1c7YcAPGFAi/HhvY1uyt7HN621s4z0NrSgf/F0AX6i7sgV1auxqkNflNCe7nOZ4qfDRgBLgx/ua2l0fOugeg8+7nGbUyTGr3JNjVsWLhX9k+FJWCvyOvqZ2buEjfKETo1f66igGPhpQIPxYX1N7ysLPCV/o+KgVqeOjVsQKgS8MKBC+09fU7ln4eeGDvGMjlzv54B8etoQVCj9j4RcMnx8budxXxjehP/hoQJ7Hjv3lFw9f6OiIZd7REctiueALA/L8w7XP/NLhg1K54KeGLmb2bSda+PzI8KW+OrLBRwNyvOdb+OHAFzo8bElch39oyCKW6wvXfmSFC9+Xq8MPGKAdL1j44cIXSg1dHFfhowHawVrSwo8Evq+kCv/g4IUs26nmvXiwZgI+PzRkkafCDxigHClb+NHABzkAHw1QLlMSFn6k8PnBwQsTAP/AoAVMv8lyLfxI4ftyAX7AAHmFmLbwI4XvKw3w0QDlDtez8COFzw8MWuAB/N/ibzL9Av1uuMP9P8P3lQH4AQNk94KFHy18IYCPBiitI8bhUxcBfDTg15feYHrfjvFfPnURwOcAHw1QmqaMP3aoiwA+B/jCAK1jzfgzn7oI4KMBv7z4OtPbBY3/w6UuAvgc4KMBSq+m8bcd6iKAzwG+MEBrlDX+qkldBPDRgJ9feI3pXcrG3/OpiwA+B/hogNIibvwji7oI4HOA/9PzrzK9P9/4Fy51EcDnAD9ggByMMH68QF0E8DnARwOUyRTjZzvURQAfDfjxuVeYPhZk/GCNugjgc4AfMEDOYxk/1aQuAvgc4KMBykCc8SNl6iKAjwb88OzLTJ9GNH6eT10E8DnADxggx0CNX6ZQFwF8DvDRAGUO1/hNFnURwEcDvn9mPtOHoI1fI1IXAXwO8AMGyAl043e41EUAnwN8NEAZ/zd+gU5dBPDRgO+ensf03QvGuxeoiwA+B/hogLL4wnjrCHURwOcAXxigbR0x3rdDXQTw0YBvn5rL9JUvxpumqIsAPgf4aICyb8d4xxp1EcDnAF8YoC07Mt4uSF0E8NGAb56cw/RNU8Z7NamLAD4H+GiAsubLeKMsdRHA5wD/6ydmM33HmvEuZeoigM8BfsAAudzOeIs4dRHA5wAfDVC2Cxrvz6cuAvhowFexWUxf7Wh8OIK6COBzgB8wQO7UND6ZQl0E8DnARwOUpabGx4KoiwA+GvDl401M3yhrfCaLugjgc4AfMECu8jU+EEddBPA5wEcDlF3KxqcRqYsAPhrwxWONTF9kbXwUtJy68eE+oXINMAyfA/yAAXKLuPE53HLgw1n+9Q86S/47BPA5wEcDlBXuxoegy4UP5/mlmkAAHw34/NEGpu/PNz6BHgZ8UCkmEMDnAB8NUMILjI//hwUfDtWuvb+3qL9JAJ8DfGGAlhxhfPdCmPDhYK0YEwjgowGfPVLP9NgO44svwoYPKtQEAvgc4KMBSmaK8a0jUcCHr9urSTfv3yeAzwG+MEALrLmTVr5QXaaUCx8N2D+wjulpQRkLP3L4GYCPBihRTZ6FHyl8Xx7A3zegluk5WWkLP1L4fP/AujTADxggA8pcCz9S+L5cgI8GKAlxCQs/Uvh834DaBMDvrKhhejyfY+FHCt+XA/ADBijZiJ6FHxl8T4WPBmjBlEkLPxL4vpIq/L0PV7NsqaBxCz8S+Lyzoiauwg8YoKWCuhZ+6PBdHT4akCWSNW7hhwoff/0qfPehKtZfHm6HhR8a/I5s8AMG5MjDTVn4ZcNP5YKPBvQTRhyTwZQWfmnwvc6Kmlgu+J8+OJMVkgTtyGBKC784+JnOihqnP/hoQAFJ0I4MprTwC//l54UvDCgihjsmgykt/PzP/H4fO6BPHpjBis5Al8GUFn6RbzvZ4KMBxWSgy1TQuMxGtPD//cjK+p7fH3xhQAnw1UjWuIzn8+5B+J482/nP8UKh8D++fzorBz7TgikdGVLmyqgmTwbW3OnwM/IaMS0vUxL6kXKp8NGAEOAzNZ5PzclSA2vU5Ah1hbu6S1ldaqpuF1TXfKn7dtTFF+oEujoKqs5kqcMRapey2i6o9u2oF+jqTVYY8D+6bxqz8AnhBwyw8M3D9/UPTf23lD6warEAAAAASUVORK5CYII=","settings":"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","clock":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAALnElEQVR4nO2d+VMUSRbH6x9a9nBmj9776vFEVMQbFQ8ORXAcR9EZDxqPHTeGDXdiQ0WR9RpFR0cbD1AEb8UWEFBbxmvwvi117iDexquofJudVdX0kVndu9aL+P5GtB2fb1md+fK9fFrJR90a06y/XSUVrwwbmrniCmnG8sukomWXSIUVXaSCQCcpv7yDNH3pRUPTlrSTpi5uI01Z1ErK+/ACafIHIdKkhedJExe0GMotO0eaMP8safy8M6Rx758mjZ17ijTmvZOk0XNOGBr17nFSzuxjpJGlzaTskibSiFlHScOLG0nDZh4xlDXjMGloUQMps7DekAc/hfDJAA9+auAPKTikyYTvLwh0BvLLO4L55R3h/PIOffrSi73Tl16EaUvaSVMXt5GmLGol5X14gTT5gxBp0sLzpIkLWgzllp0jTZh/ljR+3hnSuPdPk8bOPUUa895J0ug5JwyNevc4KWf2MdLI0mZU78jSZj27pCmcXdIUzC5pCoyYddQvA36EAQnC9xUEOqsKAp16QaAT8ss7SAj+/wC+oeySJtKIWUeZ9OHFjVXDixt9icInAxKA7yus6AoidKY3DD4ML24kDZt5JDhs5hFfvPAH5x/UEoFfWVjRBR58gm8oa8ZhVGU88MmAGOFnFFZ0hTz4jvANDS1qCA0tasiIBb5hQIzw/YUVXboHv0/4THpmYb2/L/iDph/QYoXf68GPGT5kFtajetGEaPDJgD5eO96THz98Q0MKDulDCg5lOME3DOjjB9d75ycOnynkBH/gtP2at9pRCx8G5x9EVdrBJwMc1vkefDnwDQ2afsAnwh8wtU5z2uF6myy58FFBEX6EAUJ6wYMvF76hgdP2+3j4ZICQWKvy4CuBj6ri4fefEtTssppvYmLNDfgwYGqdzsOPMIBLKXvw1cBn8jP4ZAB3mBLw4CuFD/2nBAMM/jt5+zTxJCvowVcKHxVk8CMMMI8Qwx58pfBRYQafDODOcHUPvlL48E7ePp3B90/eq4kH6Gl/hjt7ZQiWre2Ef24Jw9rabli7oxtWb74CFWs6oGR5S7rDR/Uy+BEGmNULaQd/8ScdsOdID4Rv6PD9D73QV+DfXLn+AnY13IKF/2hNN/iGGHwygCsdSQv40xadg+0HbsG9R1/3CbyvuPvwK9gavA65846nC3wy4K+TPtfEup2Uwp9Ydgb2HLkNP8TwpMcb+D9j56GbkDP7aKrhA4NPBnBFUymD/8m2q/D0xXfSwYvx5Pm38HFNZyrhA4NvGCBUrKUEfuPZBzHBe/Hqe2i9/BTqmu/A5n3XYV1tN6yrvQqb9l6Duubb0HrpCbx4GZuJ9SfvpAo+GfCXiXs0sVzQVfjFy0IQvqlHBfXgyTewq+FLmP9xa8xLzbmrzkPtwZtw/3H035DL155D3oJjbsMHBp8M4Go1XYM/56PWqD+yt+6+Npaaya7zK2u64Mbtl47/zp0Hr6FwyUk34QODbxggFMq69uRHg78leEP6JqtmT3dUEyaXNbsFnwz4c+5uTaxSduWd7/Tawae+rLJN2Q53zsqzjv8bLn3xzC34wOCTAVyJeMp+cNuuPIOJZadihi9GrJusnNJGCHU9tv0OB4/3uAEfGPw/TfhME+vzlS81neDHm9txMiDWTZaTCas2tKuGDwx+hAFmY4TSTZbdOh9fO/E8+ey1Y2dAPDvckSWHbV9Hj599A1lFh1TCBwafDOA6U5SlF3CHaxeJvvPFSCS9ULr8tO132r7/mkr4ZMAfx+/SxLYgZbkdu/RCMqsdOwMSSS9Ufxa2fBamLUaVNqiCDwx+hAFmP5aSrCYm1sTAV08yqx0xksntXO+xrspqdodVwQcGnwzgGuKUpJTt1vzJbrKcDEgkvbBqfbvl827ff60KPhnwh3E7NbEbUUk+XwxMLyS7zrczIJnczr1HX1k+c87KUyrgA4MfYYDZBir9JAsPU8TA3E6ymywxkk2sbQt+YfnMT+u6VcAHBp8M4PpwpR8j4kmWGPEk1px2uE4GJJpYmxU4YfnMru6nKuCTAb8fW6uJTdDSz3DFY0RMKctIL9gZkGxW87n+bcRn4ndXAB8Y/AgDzA506QfoYmA+X0ZuRwwZKeWWjoeWz51S1igbPjD4ZADX/i+1dASrF8TAwxQZiTUnA5JJKe9uuGH53LK/n5YNnwz43Zgdmnj3gtS6HVxqioEnWTJKR5IJpx3u+trLlr9dsfaCbPjA4JMB3MUXUoumsG5HDDxGlFG3k0w47XBXb7IumSs3tsuGDwy+YYBw64jUijUsmrIacFVK0ZQMA8RN1upNF20MaJMNnwz47ejtmnjli9RyQaxYEwMP0GVVrCVjgN0Ot6r2kuVvV6wJyYYPDD4ZwN23I7VWE8sFxcDqhTQsFzS0u+G65fvOW3VKNnxg8A0DhMuOpBbKYq2mGFg6ko7w8Ye25aL1tG7SvMOy4ZMBvxn1qSbeNCW9StmyEXv5XVrCR9ltxBTABwafDOCu+ZJeIo6FsmJg3U66wZ+xpNnyPTuvPlEBHxj8X+ds08Q71qTX52OVshhYNJVO8FFb9lr3LFv3hVXABwY/wgDzcjvpzRFYIi4GVqylE3xc5dx9+NryPUsqjqmADww+GcDdLqikMwVLxMXAirV0gY9LTTF67r9SBZ8M8I3cqolXOyppC8L6fDGwIiEd4KOufWn9ndqw85Iq+MDgRxhg3qmppCcLmyPsuluwXDDV8Nft6LJ8L/yuWYVBVfCBwScDuEtNlTXEYXOEXWC5YKrgFy22Fnhh4A+yQvhkwK+yt2jijbLKuhGxMwWbI+xeRVgu6Db8IflB21fPo6dfQ/+8z1XCBwY/wgDzKl+lraDYmWIXWCbocn0+nLPZ9WIs+1eLavjA4JMB3F3KyvtwsTPFyQQsF3TjyXeCHzx6ww34ZMAvR2zWxIusXWmCxs4Uu8DXEZYLqnzn2712wNz1ugQfGPwIA8xbxF3pQMe2IGyKcAosF3RjtcOi594rGFVywC34wOCTAdwV7q61/2NbUDQTsFwQK9ZkbLKcnnoGP3duvZvwyYBfDN+kiffnu3r3ArYFYWdKtMCKNSyawrqdeBJruJS0Sy/wga8dl598MgDhkwHc8IKUXHyBnSmxBKaLsXQEqxfwAB3PcPEYEU+y8DAF8/liStkpXPzBFeEDg28YIEyOSNmtI9iZgs0RqgPX+S4tNZ3gkwE/H/ZvTRzbkdIrX7AzBZsjYrmUI97Az8TXkgubrL7gA4NPBnAzU9Livh1sjsD6fCwRTzYwq4mJNcW5nXjgA4NvGCAMrEk5fHG1gyXiWKWMhbKxXleDP654mKIwn58MfDLg7awaTZwW1JtO8O1WO1irieWCWLGGRVNYt4NLTaxeUHSALht+L4NPBnCjmvR0hq+gStlt+CidwX9r6EZNnJMV9uArhQ9vZ9WEGfwIA8wBZUEPvlL4qCCDTwZwE+ICHnyl8OGtoRsDDH6/zGpNHM/n9+ArhY/yM/gRBnCzEXUPvjL4Og+fDBAGU1Z58JXAR1Xx8H82ZINmNxXU58FXAh/6ZVb7ePgRBghTQYMefOnwgyJ8MsBmJKvPgy8VPj39PPyfDl6vRZuHW+nBlwa/0g5+hAEO83BDHvyk4Yec4JMBUYYRZ5iDKT34icHX+2VWZzjB/8mgKi2WSdB+czClBz8++L39Mqv90eCTATFMgvabgyk9+LE/+X3CNwyIYwx3hjmY0oPf9zs/6muH6ccD12lxz0A3B1N68ONc7djBJwPimYFuTgX1mbMRPfj/3WTZrvOjwTcMSAA+P5LVZ47n099A+LqZ27GkF2KFnzFgrZYMfE0YTOk3h5QFzVFNujmw5n8dfq95jBg2D1MCYko5UfhkgAT4Gj+ej5+TxQ+s4SdH8Fe483cp85ea8rcL8td88fft8Bdf8B3ofCso35PFN0fwVcp8uSBft8MfoPMnWTLg/6j/Gs2Dn0L4EQZ48N2Hj/oP+NiBQ5JBYn0AAAAASUVORK5CYII=","mine":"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"};
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/溏心次元/icons/'+k+'-20001.png')).replace(/^file:\/\//,'');
      if(path.charAt(0)!=='/')return '';
      var file=new Packages.java.io.File(path),bytes=Packages.android.util.Base64.decode(icons[k],0);
      if(!file.exists() || Number(file.length())!==bytes.length){
        file.getParentFile().mkdirs();
        var stream=new Packages.java.io.FileOutputStream(file);
        try{stream.write(bytes);}finally{stream.close();}
      }
      return 'file://'+path;
    }catch(ignore){return '';}
  }
 function cap(s,re){return (re.exec(s||'')||[])[1]||'';}
 function entities(s){
   return String(s||'').replace(/&amp;/gi,'&').replace(/&quot;|&#34;/gi,'"').replace(/&#0*39;|&apos;/gi,"'").replace(/&nbsp;|&#160;/gi,' ');
 }
 function clean(s){
   return entities(String(s||'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<[^>]+>/g,' '))
     .replace(/‘‘’’|““””|[<>]/g,'').replace(/\s+/g,' ').trim();
 }
 function decode(s){try{return decodeURIComponent(s);}catch(e){return s;}}
 function excluded(s){
   return /未成年|未滿|少女|流出|未滿18|未满18|幼童|幼女|儿童|小女孩|小学|小學|中学|初中|高中|学生妹|校园学生|萝莉|幼齿|(?:^|\D)1[0-7][岁歲]|偷拍|偷录|偷窺|窥拍|针孔|走光|外泄|泄漏|泄密|泄露|流出|灌醉|醉酒|下药|迷药|强迫|强上|强行|强制|不知情|熟睡|睡奸|迷奸|强奸|性侵|强暴|私拍|私密照|换脸|换臉|裸贷|报复|开盒|人肉搜索/.test(clean(s).replace(/\s/g,''));
 }
 function origin(raw){
   var m=/^(?:https:\/\/)?((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63})(?:\/(?:banshu\/?)?)?(?:\?[^#\s]*)?$/i.exec(String(raw||'').trim());
   if(!m||m[1].length>253||/(?:^|\.)(?:localhost|local|internal|lan|home|arpa|invalid)$/i.test(m[1]))return '';
   return 'https://'+m[1].toLowerCase();
 }
 function videoId(id){return /^\/(?:voddetail\/\d+|vodplay\/\d+-\d+-\d+)\/$/.test(id);}
 function actorId(id){return /^\/actordetail\/\d+\/$/.test(id);}
 function pagePath(p){
   return videoId(p)||actorId(p)||/^\/(?:banshu\/|label\/(?:tags|sort)\.html|vodtype\/\d+(?:\.html|(?:-\d+)?\/)|vodsearch\/(?:-------------\/\?wd=[\w%.-]+|[\w%.-]+----------\d+---\/))$/.test(p);
 }
 function headers(path){return {'User-Agent':ua,Referer:base+path,Origin:base};}
 function page(path){
   if(!pagePath(path))throw Error('route');
   var s=String(fetch(base+path,{headers:headers('/'),timeout:10000})||'');
   if(!s||/Just a moment|Attention Required|<title>[^<]*验证码/i.test(s))throw Error('request');
   return s.replace(/<!--[\s\S]*?-->/g,'');
 }
 function asset(raw,media){
   var u=entities(raw).trim().replace(/^\/\//,'https://');
   if(/^\/upload\//.test(u))u=base+u;
   var host=cap(u,/^(https:\/\/[\w.-]+)\/[^\s"'<>;{}#\\@]+$/i);
   if(!origin(host)||/\/(?:\.|%2e){1,2}\//i.test(u))return '';
   if(media)return (host===base||/^https:\/\/[\w.-]+\/\d{8}\/[\w-]+\//.test(u)||/\.cdn2020\.com$/i.test(host))&&/\.(m3u8|mp4)(?:\?|$)/i.test(u)?u:'';
   return /\/(?:upload|\d{8})\/.*\.(?:jpe?g|png|webp)(?:\?|$)/i.test(u)?u:'';
 }
 function cards(html){
   var out=[],seen={},re=/<section\b[^>]*class="item-box"[^>]*>([\s\S]*?)<\/section>/ig,m;
   while((m=re.exec(html))){
     var row=m[1],first=row.split('</a>')[0],id=cap(first,/href="([^"]+)"/),title=clean(cap(first,/\stitle="([^"]+)"/)||cap(row,/<h2\b[^>]*>([\s\S]*?)<\/h2>/));
     if(!videoId(id)||seen[id]||!title||excluded(title))continue;
     seen[id]=1;
     var img=asset(cap(first,/<img\b[^>]*?\s(?:data-original|src)="([^"]+)"/i));
     var date=cap(row,/<small>\s*(\d{2,4}-\d\d-\d\d)/);
     out.push({id:id,title:title,img:img,date:date,badge:/字幕|中字/.test(title)?'中字':''});
   }
   return out;
 }
 function directory(html,people){
   var re=/<a\b[^>]*\shref="(\/(?:actordetail|vodtype)\/\d+(?:\/|\.html))"[^>]*>([\s\S]*?)<\/a>/ig,m,seen={},out=[];
   while((m=re.exec(html))){
     var id=m[1],name=clean(m[2]),num=cap(id,/\/(\d+)/);
     if(people!==actorId(id)||seen[num]||!name||name.length>28||excluded(name)||/更多/.test(name))continue;
     seen[num]=1;
     out.push({id:id,title:name,img:cap(m[2],/<img\b[^>]*\ssrc="(\/upload\/actor\/[^"]+)"/i)});
   }
   return out;
 }
 function nextPage(html,path,pg){
   var n=cap(html,/<a\b[^>]*href="([^"]+)"[^>]*class="laypage_next"/i);
   if(!pagePath(n))return '';
   var type=cap(path,/^\/vodtype\/(\d+)/);
   if(type)return n==='/vodtype/'+type+'-'+(pg+1)+'/'?n:'';
   var q=cap(path,/\?wd=(.+)$/)||cap(path,/^\/vodsearch\/(.+)----------\d+---\/$/);
   return q&&decode(n)===decode('/vodsearch/'+q+'----------'+(pg+1)+'---/')?n:'';
 }
 function source(html,path){
   var raw=cap(html,/var\s+player_data\s*=\s*(\{[\s\S]*?\})\s*;?\s*<\/script>/i);
   if(!raw)return '';
   var x=JSON.parse(raw);
   if(!x||x.link!==path||x.flag!=='play'||x.points>0||x.trysee>0||x.encrypt!=0||!/^(?:dplayer|ckplayer)$/.test(x.from))return '';
   return asset(x.url,true);
 }
 function episodes(html,id){
   var out=[],seen={},r=/<a\b[^>]*href="(\/vodplay\/(\d+)-\d+-\d+\/)"[^>]*>([\s\S]*?)<\/a>/ig,m;
   if(/^\/vodplay/.test(id))return [{id:id,title:'立即播放'}];
   while((m=r.exec(html))){
     if(id!=='/voddetail/'+m[2]+'/'||seen[m[1]])continue;
     seen[m[1]]=1;out.push({id:m[1],title:clean(m[3])||'线路 '+(out.length+1)});
   }
   return out;
 }
 function streams(u,txt,expected){
   if(!/^#EXTM3U\b/.test(txt))return [];
   var out=[],re=/#EXT-X-STREAM-INF:([^\r\n]+)\s+([^#\s]+)/ig,m;
   while((m=re.exec(txt))){
     var h=Number(cap(m[1],/RESOLUTION=\d+x(\d+)/i)),p=m[2];
     if(!/^https?:|^\/\//i.test(p))p=(p[0]==='/'?cap(u,/^(https:\/\/[^/]+)/):u.split('?')[0].replace(/[^/]+$/,''))+p;
     p=asset(p,true);
     if(h&&p)out.push({url:p,name:h+'P',height:h});
   }
   if(out.length)return out.sort(function(a,b){return b.height-a.height;});
   if(/#EXT-X-STREAM-INF:/i.test(txt))return [{url:u,name:'自动画质'}];
   var total=0,inf=/#EXTINF:([\d.]+)/ig;
   while((m=inf.exec(txt)))total+=Number(m[1]);
   if(!total||(!expected&&total<=6)||(expected>15&&total<Math.min(30,expected*0.45)))return [];
   return [{url:u,name:'原站画质'}];
 }
 function play(x){
   if(!videoId(x.id)||excluded(x.title))return empty;
   try{
     var u=source(page(x.id),x.id),hd=headers('/');
     if(!u)return 'toast://原站未提供公开播放地址';
     var lines=/\.mp4(?:\?|$)/i.test(u)?[{url:u,name:'MP4'}]:streams(u,String(fetch(u,{headers:hd,timeout:9000})||'').trim(),0);
     if(!lines.length)return 'toast://未取得有效播放清单，请重试或查看原网页';
     return JSON.stringify({urls:lines.map(function(z){return z.url+'#isVideo=true#';}),names:lines.map(function(z){return z.name;}),headers:lines.map(function(){return hd;})});
   }catch(e){return 'toast://播放请求失败，请重试';}
 }
 function array(s){try{var a=JSON.parse(s);return Array.isArray(a)?a:[];}catch(e){return [];}}
 function read(k){return array(getItem(ns+k,'[]')).filter(function(x){return x&&x.title&&videoId(x.id)&&!excluded(x.title);});}
 function remember(k,item){
   var a=read(k),rest=a.filter(function(x){return x.id!==item.id;});
   if(k==='history'||a.length===rest.length)rest.unshift(item);
   setItem(ns+k,JSON.stringify(k==='history'?rest.slice(0,120):rest));
 }
 function record(){return getItem(ns+'record','0')==='1';}
 function lazy(k,data){return $(empty+'#noLoading#').lazyRule(function(k,json){return $.require('ruleRepoCore').act(k,JSON.parse(json));},k,JSON.stringify(data||{}));}
 function link(state){
   state.slot=ns+'view.'+Date.now()+'_'+Math.floor(Math.random()*1e8);
   return $(empty+'?id='+state.slot+(state.kind==='detail'?'':'&p=fypage')).rule(function(json){$.require('ruleRepoCore').open(JSON.parse(json));},JSON.stringify(state));
 }
 function change(slot,s){return lazy('switch',{slot:slot,state:s});}
 function act(k,x){
   if(k==='play'){base=origin(getItem(ns+'domain',''))||fallback;return play(x);}
   else if(k==='switch'){
     if(!/^txcy\.(?:home|view\.\d+_\d+)$/.test(x.slot))return empty;
     putMyVar(x.slot,JSON.stringify(x.state));clearMyVar(x.slot+'.next');
   }else if(k==='favorite'&&videoId(x.id)&&!excluded(x.title))remember('favorites',x);
   else if(k==='record'||k==='layout')setItem(ns+k,getItem(ns+k,k==='record'?'0':'1')==='1'?'0':'1');
   else if(k==='default')return setDomain(fallback);
   else if(k==='follow'&&actorId(x.id)&&!excluded(x.title)){
     var a=following(),rest=a.filter(function(y){return y.id!==x.id;});
     if(rest.length===a.length)rest.unshift(x);
     setItem(ns+'following',JSON.stringify(rest));
   }
   else if(k==='clear'){
     if(!/^(history|queries)$/.test(x.key))return empty;
     var key=ns+'clear.'+x.key;
     if(Number(getMyVar(key,'0'))<Date.now()){
       putMyVar(key,String(Date.now()+5000));return 'toast://5 秒内再点一次确认清空';
     }
     clearMyVar(key);setItem(ns+x.key,'[]');
   }
   refreshPage(k==='switch'||k==='retry');return empty;
 }
 function head(d,title){
   d.push({title:'‘‘’’<font color="'+color+'">▍</font><b>'+clean(title)+'</b>',url:empty,col_type:'text_1',extra:{lineVisible:false}});
 }
 function btn(d,title,url,on,col){
   title=clean(title);
   d.push({title:on&&!col?'● '+title:on?'‘‘’’<b><font color="'+color+'">'+title+'</font></b>':title,url:url,col_type:col||'scroll_button',extra:{lineVisible:false,backgroundColor:on?'#FCE9EF':'#F5F5F7'}});
 }
 function text(d,s){d.push({title:s,url:empty,col_type:'long_text',extra:{lineVisible:false,textSize:16}});}
 function br(d){d.push({col_type:'blank_block'});}
 function feed(title,path){return {kind:'feed',title:title,path:path};}
 function query(input,slot){
   var q=clean(input).slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
   if(!q||/^\.{1,2}$/.test(q)||excluded(q))return 'toast://请更换搜索词';
   var state={kind:'search',q:q,title:'搜索 · '+q};
   return slot?act('switch',{slot:slot,state:state}):link(state);
 }
 function searchBox(d,s){
   d.push({title:'搜索',desc:'搜索片名、番号或演员',col_type:'input',extra:{defaultValue:s.q||'',titleVisible:true},
     url:$.toString(function(slot){return $.require('ruleRepoCore').query(input,slot);},s.kind==='search'?s.slot:'')});
 }
 function card(d,x){
   if(!videoId(x.id)||excluded(x.title))return;
   var u=asset(x.img),cols=getItem(ns+'layout','1')==='1';
   var caption=[x.badge,x.date];
   d.push({title:clean(x.title),desc:caption.filter(Boolean).join(' · '),img:u,pic_url:u,col_type:cols?'movie_2':'movie_1_left_pic',url:link({kind:'detail',title:x.title,item:x}),extra:{lineVisible:false,pageTitle:x.title}});
 }
 var tabs=[['推荐','/banshu/'],['麻豆原创','/vodtype/1.html'],['AI短剧','/vodtype/119.html'],['代理节目','/vodtype/2.html'],['节目企划','/vodtype/3.html'],['国产片商','/vodtype/32.html'],['国产精品','/vodtype/39.html']];
 function setDomain(raw){
   var v=origin(raw);
   if(!v)return 'toast://请填写有效域名或 HTTPS 首页地址';
   setItem(ns+'domain',v);base=v;
   clearMyVar(ns+'home');clearMyVar(ns+'home.next');
   refreshPage(true);return 'toast://域名已保存，返回首页后下拉刷新';
 }
 function domainUI(d){
   head(d,'站点域名');
   d.push({title:'保存',desc:'输入新域名或 HTTPS 首页',col_type:'input',extra:{defaultValue:base,titleVisible:true},url:$.toString(function(){return $.require('ruleRepoCore').setDomain(input);})});
   btn(d,'恢复默认域名',lazy('default'),false,'text_1');
 }
 function errorRow(d){head(d,'页面加载失败');btn(d,'重新加载',lazy('retry'),true,'text_1');domainUI(d);}
 function following(){return array(getItem(ns+'following','[]')).filter(function(x){return x&&actorId(x.id)&&x.title&&!excluded(x.title);});}
 function person(d,x){
   var u=asset(x.img);
   d.push({title:x.title,img:u,pic_url:u,col_type:u?'movie_3':'text_3',url:link({kind:'actor',title:x.title,path:x.id,item:x})});
 }
 function filterActors(q,slot){
   return act('switch',{slot:slot,state:{kind:'actors',title:'演员广场',filter:clean(q).slice(0,32)}});
 }
 function actors(d,s,pg){
   var key=s.slot+'.actors',f=following(),q=s.filter||'',list;
   if(pg===1){
     btn(d,'全部演员',change(s.slot,{kind:'actors',title:'演员广场'}),!s.only,'text_2');
     btn(d,'我的关注 · '+f.length,change(s.slot,{kind:'actors',title:'演员广场',only:true}),s.only,'text_2');
     d.push({title:'筛选',desc:'输入演员姓名',col_type:'input',extra:{defaultValue:q,titleVisible:true},url:$.toString(function(slot){return $.require('ruleRepoCore').filterActors(input,slot);},s.slot)});
   }
   if(s.only)list=f;
   else{
     list=array(getMyVar(key,'[]'));
     if(!list.length||pg===1&&!q){
       list=directory(page('/label/tags.html'),true);
       if(!list.length)throw Error('actors');
       putMyVar(key,JSON.stringify(list));
     }
     if(q)list=list.filter(function(x){return x.title.toLowerCase().indexOf(q.toLowerCase())>=0;});
   }
   if(pg===1)head(d,list.length?'演员 · '+list.length:s.only?'还没有关注演员':'没有匹配的演员');
   list.slice((pg-1)*36,pg*36).forEach(function(x){person(d,x);});
 }
 function navigation(d,s){
   searchBox(d,s);
   [['演员','mine',{kind:'actors',title:'演员广场'}],['分类','grid',{kind:'sort',title:'全部分类'}],['收藏','rank',{kind:'mine',title:'我的'}],['历史','clock',{kind:'mine',tab:'history',title:'我的'}],['设置','settings',{kind:'mine',tab:'settings',title:'我的'}]].forEach(function(a){
     var u=icon(a[1]);d.push({title:a[0],pic_url:u,img:u,col_type:u?'icon_5':'scroll_button',url:link(a[2])});
   });
   br(d);
   tabs.forEach(function(a){btn(d,a[0],change(s.slot,{kind:'home',title:'溏心次元',label:a[0],path:a[1]}),s.path===a[1]);});br(d);
 }
 function listing(d,s,pg){
   if(s.kind==='actors')return actors(d,s,pg);
   if(s.kind==='sort'){
     if(pg!==1)return;
     searchBox(d,s);head(d,'频道与系列');
     var cats=directory(page('/label/sort.html'),false);
     if(!cats.length)throw Error('categories');
     cats.forEach(function(x){btn(d,x.title,link(feed(x.title,x.id)),false,'flex_button');});return;
   }
   var path=s.path,key=s.slot+'.next';
   if(pg===1){
     clearMyVar(key);
     if(s.kind==='home')navigation(d,s);
     if(s.kind==='actor'){
       var on=following().some(function(x){return x.id===s.path;});
       head(d,s.title);
       btn(d,on?'已关注 · 取消':'+ 关注',lazy('follow',s.item),on,'text_2');
       btn(d,'按姓名搜片',query(s.title),false,'text_2');
     }
     if(s.kind==='search'){
       searchBox(d,s);
       if(record())setItem(ns+'queries',JSON.stringify([s.q].concat(array(getItem(ns+'queries','[]')).filter(function(v){return v!==s.q;})).slice(0,20)));
       path='/vodsearch/-------------/?wd='+encodeURIComponent(s.q).replace(/[!'()*~]/g,function(c){return '%'+c.charCodeAt(0).toString(16);});
     }
   }else{
     var next=JSON.parse(getMyVar(key,'{}'));
     if(next.pg!==pg||next.base!==base)return;
     path=next.path;
   }
   var html=page(path),rows=cards(html),more=nextPage(html,path,pg);
   if(!rows.length){
     if(!/item-box|暂无|没有|未找到|搜索结果|演员详情|的作品<\/strong>|相关视频/.test(html))throw Error('layout');
     head(d,s.kind==='actor'?'暂未收录作品，可按姓名搜索':'暂无匹配作品');return;
   }
   if(more)putMyVar(key,JSON.stringify({base:base,path:more,pg:pg+1}));
   if(pg===1){
     if(path===tabs[0][1]){
       var picks=directory(html,true).slice(0,6);
       if(picks.length){head(d,'演员精选');picks.forEach(function(x){person(d,x);});br(d);}
     }
     head(d,s.kind==='home'?s.label+' · 作品':s.kind==='actor'?'演员作品':s.title);
   }
   rows.forEach(function(x){card(d,x);});
 }
 function detail(d,s){
   var x=s.item;
   if(!videoId(x.id)||excluded(x.title))return;
   var on=read('favorites').some(function(y){return y.id===x.id;});
   if(record())remember('history',x);
   head(d,x.title);
   var u=asset(x.img);
   if(u)d.push({pic_url:u,img:u,col_type:'pic_1_full',url:empty});
   btn(d,on?'已收藏 · 取消':'+ 收藏',lazy('favorite',x),on,'text_2');
   btn(d,'原网页',base+x.id,false,'text_2');
   var html=page(x.id),eps=episodes(html,x.id);
   eps.forEach(function(y){btn(d,eps.length===1?'▶ 立即播放':y.title,lazy('play',{id:y.id,title:x.title}),true,'text_1');});
   if(!eps.length)head(d,'暂无可用线路');
   var related=cards(html).filter(function(y){return y.id!==x.id;}).slice(0,12);
   if(related.length){head(d,'更多作品');related.forEach(function(y){card(d,y);});}
 }
 function mine(d,s,pg){
   var tab=s.tab||'favorites',fav=read('favorites'),history=read('history');
   if(pg===1){
     [['收藏 '+fav.length,'favorites'],['历史 '+history.length,'history'],['设置','settings']].forEach(function(a){
       btn(d,a[0],change(s.slot,{kind:'mine',title:'我的',tab:a[1]}),tab===a[1],'text_3');
     });
     if(tab==='settings'){
       domainUI(d);head(d,'显示和隐私');
       btn(d,'列表样式 · '+(getItem(ns+'layout','1')==='1'?'双列封面':'左图列表'),lazy('layout'),false,'text_1');
       btn(d,'记录浏览与搜索 · '+(record()?'开启':'暂停'),lazy('record'),false,'text_1');
       btn(d,'清空浏览历史',lazy('clear',{key:'history'}),false,'text_2');
       btn(d,'清空搜索记录',lazy('clear',{key:'queries'}),false,'text_2');
       head(d,'溏心次元 · 1.0.0-test.2');return;
     }
     if(tab==='history'){
       var queries=array(getItem(ns+'queries','[]'));
       if(queries.length){
         head(d,'最近搜索');
         queries.forEach(function(q){btn(d,q,link({kind:'search',q:q,title:'搜索 · '+q}),false,'flex_button');});br(d);
       }
     }
   }
   if(tab==='settings')return;
   var a=tab==='favorites'?fav:history;
   if(!a.length&&pg===1)head(d,tab==='favorites'?'暂无收藏':'暂无浏览记录');
   a.slice((pg-1)*30,pg*30).forEach(function(x){card(d,x);});
 }
 function open(initial){
   var pg=Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1),s=initial,d=[],slot=s.slot;
   base=origin(getItem(ns+'domain',''))||fallback;
   try{
     var state=getMyVar(slot,'');
     if(!state&&pg===1&&slot!==ns+'home'){
       putMyVar(slot,'{}');
       if(typeof addListener==='function')addListener('onClose',$.toString(function(k){
         clearMyVar(k);clearMyVar(k+'.next');clearMyVar(k+'.actors');
       },slot));
     }
     var saved=JSON.parse(state||'{}');
     if(saved.kind){s=saved;s.slot=slot;}
     if(pg===1)setPageTitle(clean(s.title));
     if(s.kind==='mine')mine(d,s,pg);
     else if(s.kind==='detail'){if(pg===1)detail(d,s);}
     else listing(d,s,pg);
   }catch(e){
     errorRow(d);
   }
   setResult(d);
 }
 function home(){open({kind:'home',slot:ns+'home',title:'溏心次元',path:tabs[0][1],label:'推荐'});}
 function search(){
   var q=clean(decode(String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParam('kw')||''))).slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
   if(!q||excluded(q)){setResult([]);return;}
   var id=q.split('').reduce(function(n,c){return (n*31+c.charCodeAt(0))>>>0;},0);
   open({kind:'search',q:q,title:'搜索 · '+q,slot:ns+'view.0_'+id});
 }
 return {home:home,open:open,search:search,act:act,query:query,cards:cards,origin:origin,episodes:episodes,directory:directory,setDomain:setDomain,filterActors:filterActors,source:source,streams:streams,nextPage:nextPage};
})()
