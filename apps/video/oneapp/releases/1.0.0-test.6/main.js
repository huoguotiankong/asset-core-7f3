(function(){

var OneAppV1 = (function(){
  var VERSION = "1.0.0-test.6";
  var BUILD = 10006;
  var DIR = "hiker://files/tiankong/ONE一个";
  var CORE_PATH = "hiker://files/tiankong/ONE一个/main.js";
  var ICON_B64 = {"home":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAE/ElEQVR42u2dT2/URhiH+RA575fYD1GpdyQuVnpF4bSC46aop4JUFbkcucD32BOiXVWFU+HUvSASgp1kvJl18MmGd7GVTcmfdzzvzzvOviP9pJw20vOMx+PxjN9bt7Rp06ZNmzbBZmwxMLaIjC1iY4vJ179nxhbW2KI0tqiO7efzObk6R1dl3uT0XA45yc4n/ZYyzU5tmp3O0iyfpFkep1kepVk+CB36lrHFyNhiSpAvS+DwV5JflGma5aPU5FvhgF8se3vc9O4bDP9bzDJlYvI4MWu+KsyiGHPA3zD4VXIWEjFeB/ihWVw91GwA/NVME5MPu4IfmQWv128I/NWrIULDH5kFD/yGwV/NSOGvDz5GQj3sKHxmPh0vKJHkDVfHfDf4lPLT8WIoIUBnO+7wm0wl5vkKvx38JmOfJ9xS4XvBb4aiQZu1nVjhe8NvErdZWCsVvgj85irYchEwUvhi8Jc5OF6MXARMFb4ofMqUC3+g8MXhVwdHyww4AiKFD4FPiVrPfhS+N3xKzBEwUfgQ+JQJR8BM4UPgU2YcAVbhQ+BTLEdAqfAh8KuDI1tyBCh8DPxlrhWg8HHw3QV0AP+vN++qx09fVD/d261+vLNT/XD7LjT0P7bv7VaP/nhR/fn6Xafw3QR0AJ/Ao4FfFxLRFfyPbAEdwH/w8Mna4Te5//BJJ/B5Ajak539/JTyHw/cWIDXmhwa/yat/3kLhewmQmu2E2Ps5V4EE/I+HLQVITjVpthOqAJodIeG3EiA9z+9iqukzRUXCdxaAeMgKFX4TJHwnAagn3L4IQMBnC0AuL/RBAAo+SwB6bSd0AUj4fgKEFta4IH757Vn19r+96v1B5hX6DfotJwEg+O0FCK5qckFIwF+VwBYAhN9OgPCSMheEFPwm/gL84e87CwCs5/dTgAx8NwGglyn9G4Lk4PMFAN9kBX8TBsLnCQC/Rgx+GgqEv394whWAe4fbDwEY+EwB2Bfo4QvAwd9PHQUgdi/0SYA0fCcBqK0jfRGAgM8WgNy30wcBKPgsAehNU6hpqOt087Ig4csI8NyxhnwQc3ngYgkQhu8vQGC7IHopQkwAAL6fAKG9mr0QAIK/11qA4EbZ4IcgIPx2AoR3KQd/EwbCdxcA2CIe+rYUJHw3AaD9+dshb8zaGUPh8wUAD0fQdvBQBfwaP4fC5wkAn0yhQxGhCnj5979Q+M4CUMeCQrwKLur90vCdBKDPZN0P6YDGz793An8vYQro6kAcbQfflJ5P8FkCuj6NSIciSMR2l4f0dsZL8F2M+avwuQLKvh8FRS8pt4W/l5yUHAFW4UPgUyxHwEzhQ+BXH5L5jCFgWbZD4cvDp0w4AmKFD4FPiTkCIoUPgU+JOAIGCh8Cn8L7gm5dLUjhy8Lnf8i7LtWk8OXgU/gfbqU6WXWpJoUvA7/8kMzdao/VdbIUvj983uznAgGDxOEqUPjzq3p/u4JvVKRM4XvBp/gVequLlCn8dvD9SpjUAoaXDUUKf37d0CNTXY8qxCl8J/i8p15HCSOFz4aPqaZHEhT+muA3jSrE1TVRFP73Yz62mOeKhCEVKVP4Z7MdsRuuo4jxRVfDhj1kdV/Q+X8SBlQnqxGxQWs7cesnXJCILSrVRNWCbvKSMt1knRfWum5ULYgK1lDNFCrbQZUjqHgBfT+/D1tHaPcCvUCnd7h1T4+C6u3atGnTpu1GtC9Zf2HP1HECeQAAAABJRU5ErkJggg==","home_active":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFZ0lEQVR42u2d224bVRSG+xC5tpQ0hya1TcEzz4IUZB7C93kHNFJDW06lTZM6DscW21BFQqJIfgEkBBh6gYBb6qvpjPdGazzTHApk7Zn9j/fEa0n/rS++bzyzZx9mXbkiJSUlJSVlsfxBWPMGYdsbhIHXD4+9fjj2+uHE64fK64fa+yrUrdN5fDZvPKK8OMmXZ/M65Ytz+XyWG1k+O5dPX+jXzueTLFGS5lES1TyKJs2jaNzsRcfNXhQ0e1G70YtqbkMfhkv+IOz4g3DkDUKdpP8vcRv+SXonaVAOk4wah1GncRgtuQS+5g/DwB+Eys/AX074p6Ma3Siod+f8r/CH4Y4/nIFfIPi60Y10fRZV70Y78wDf8ofhyB/OwC8o/FkeJhnVH0atsuC3k6te4Gfws6j6QdRGw+8k4AX+efi6fhDp67N0BP784KeJO4jbjsDnwdfX95O0bT5w5Z5vBp+itvbjlg0BMtoxh6+3KA/ikY1xvsDPBz/LTpE3XCXwC8GnqK29uJZHQCDwC8PXW3tJgjwTa0rgW4FPUZt7MX8CL53VFPh24OtNyn2Dd4NLPqU8D/iUERd+TeBbh5/l4odxupIl8O3Dp7Q5AgKBD4GvN+8xRkPpGq7Atw9fX7sXH3MEjAU+BD5lzBEwEfgQ+JQJR4AS+BD4+trHseIIEPgY+EkuFiDwYfBZAsqG//a3ke79OtXPJkrHSsMrUlo/e6509+ep3n4SlwrfTEAJ8An8vItElAV/4y5XQAnwv/9LaVfq6R+qFPg8AQty5b/6T1Bw+Bt3p2YCUPd8V2v76ykUvpEA1GjHxav/5b/gJwWFv/ERUwByqEmjHVfrt+caCp8lAD3Oj93lnwxRkfCZArAvWa4XEr6ZANAbbhUEoOCvswUApxdcLyT89Q85AsBzO84LAMI3FoCYWOPW4Q9a37itde2dYqHfoN/KLcAifCMBqFlNbtmAf1pCLgGW4bMFIKeUuWULfhZjAQD46x8wBKDn8yshAASfJwC8mOL8LQgIf81YAGAly/WHMBK+mQDQMqLrhYS/9j5XAHANtxICQPB5AsAL6M4LAMJnC0DuXqiSANvwWQLQW0eqIgABf+09rgDgvp0qCEDB5wkAb5pCDUNNh5v/VUj4q8YCADvWkC9iJi9c/y8AA99MAGi7IHoqorgAHHy+AOBezUoIAMFfvcMRAN4o6/wtCAifJQC9S9n5hzAQvrkAwBbxyOVtKVMNhb96RxkIAO3Pp63hzm7M+ltD4V+9zRUAPBzR/cXdrYkHPyoofJ4A8MmUt57Ezgp48zEWvoEA7LEgOhTh5NUPhs8UUM6ZrKd/uvMs+O73cuBfvcUUUNaBODoUsShXPsFnCSj7NOL2N9NEBG0NL2OISkNNGu0Q+DLu+afhcwWoqh8FRU8p54W/ckspjoCJwIfAp0w4AsYCHwJfr7yrLv5YR9q2Q+Dbh0855ggIBD4EPiXgCGgLfAh8ysWfLKNuQQIfAl+v7CreF3TTbkEC3y58/oe801ZNAt8efErHRMBS2qpJ4NuBr5Z3lVnvsbRPlsAvDl8v7yqzj3dTUZOytE+WwC8Gn67+fA3fqEmZwC8En1Ks0VvapEzg54NfrIVJKqCVNikT+Gbw1fJNZae7HnWIE/hG8PXyTWW3qx51iBP4bPiYbnrUIU7gzwn+Swn7cTttUibwX73nY5t5ZkUd4qhJmcA/Ge1Ye+AaiXgQ76R9shb5Jav8hs5nJOzFNeqTlbZqWqS5nSD3Gy6iqE8WtWqibkGXeUqZZjWNJ9ZKl3E/rlHDGuqZQm07qHMENS+g7+dXYesI7V6gBXRaw6VlRFrJWnHpapeSkpKSuhT1D7ZBhDcKCba+AAAAAElFTkSuQmCC","discover":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFe0lEQVR42u2dwW4TSRCGeYic/RJ+CA7ZKwcO8wAcAMlHUF6ArLQwt124b7iwbDiwgHwJQfJL+EZCmEnSdtqTndPMUmZGOFnHru7+q2PiaqmkHCZq6ftmenqqS65bt3To0KFDhw7gMLbsGFsmxpapsWX/299DY0trbFkZW9an9t+LcbY4ThbFuI3zC3HMidHFyL9HlY/ObT46H+ajop+PijQfFUk+KjqrDn3D2LJnbDkgyFfFisOfiWJeDPJR0ctNsbE64CfTuz1t7+4bDP97mGlUmSnSzFzzU2Em5RYH/A2DX2c/gkRsXQf4rpksXmrWAP5sDDJTdGPBT8yEd9evCfzZpyGRht8zEx74NYM/Gz2Ff33wZSQ0y47CZ8bX0wlFgnzh6prvBp+i+no66SIE6G7HHX4bA8Q+X+H7wW9jK+QLt1L4QfDbpajjk9tJFX4w/DZSn8RapfAh8NunYMNFQE/hw+BP4+h00nMRMFD4UPgUAy78jsKHw6+PTqbR4QhIFL4IfIrEe/ej8IPhU6QcAX0J+G8+fKofPv61/uXu/fr2nXusoGsfPt6ud9/vO8P/+93+9H+d53u0Pf1fAfgUfY6AIRp++uIlG8JV8ez5Dhs+XRs639M/dtDwKYYcARZ954fCaGP33T7rzkfN9/qfj0j4FJYjAFo6QssOCggtKcvWfLoGNd+DR9tI+PXRia04AqAvXJc1mLNGL3vhIufbvHsfCX8aSwWgdzsoGG0s2+2g50PCdxcA2GrKCChWQoArfDcBoH0+XsDifX4sAT7wv7AFAD+yogkw8QT4wucJAH/hRhEw84UrLSAEfrAAn/SCuIBL6QVJAaHwgwT45nZEBczJ7UgJQMD/cuwpICSxJibgisSahAAUfC8BoVlNEQELspro+ZDwnQUgUspwAUtSyiICQPCdBKDy+fBUxJK8PToVgYTPFoA8TEEmxyhXv+zghK5BJuOQ8FkC0CdZdJiCAnL5oGReINPRf739CIUfJiDgGBF5QMIJujZ0vt9+34HD9xcAOMPdBR4RcoIOU2gJ2XSYj66l/5G48/0FrO8BOhz+obMAhQ+F7yZA4cPh8wUofBH4PAEKXwz+4fEZV4DCl4DPFKDwpeAf5o4CFD4WvpMANPzYtZphH2J7IvDZAtDwY9dqYlIRf8LhswRI3PkxazXpGlwybg8KHyPAcc2PXav5AJyORsIPF+Dxwo1dq7kJng8JP0yA524ndq0mej4k/ANvAQFbzdi1mjEE+ML3ExC4z49dqyktIAS+uwDAR1bsWk1JAaHw3QSAvnBj12pKCUDA5wsAphdi12pKCEDB5wkA53Zi12qi50PCdxaASKzFrtWUFRAG30kAKqsZu1ZTTkA4/IOMKQCZUo5dqykjAAOfJQCdz49dq4lORSDhcwVUyMOU2LWa2GTcEyj8g+ys4giwyJOs2LWalEJGzffq7R4SPoXlCBiijxFj12rSYQriQAYMv/6cjYcMAdO2HfAz3Ni1mvQk+M33ROLOJ/gUfY6AVA/QReBTpBwBicIXgU+RcAR0FL4IfAreL+g23YIUPhY+/4e8m1ZNCh8Hn4L/w63UJ6tp1aTwMfCrz9nYrfdY0ydL4YfD5+1+5gjoZA5PgcIfL7r7/Rq+UZMyhR8EnyKs0VvTpEzh+8EPa2HSCOhetRQp/PGypQfTXY86xCl8J/i8r15HCT2Fz4Yv002PJCj8a4LfDuoQ1/REUfj/X/Nlm3nOSOhSkzKF/2O3A3vhOorYmvc0rNlHVvyGzpckdKhPVitijXI7qfcXrpCIDWrVRN2CbnJKmV6yzom12IO6BVHDGuqZQm07qHMENS+g38//CeBXVL1AB+h0htvc6clK3e06dOjQoeNGjP8AQS21ByvIFF0AAAAASUVORK5CYII=","discover_active":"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","vod":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAEd0lEQVR42u2dS3KjMBCGcwivuYQPMSeYJQeYLXtfgvt470t4lyckFo7AwwrPNEETO+Pg1rNBblX9VV5/H8hCtOi7Ox48ePDgwcPhELJNhGxTIdtcyHb99/dWyFYK2XZCtsed/H2e9/G8jWWvcjjLKybVecqPdGV1kGV12JZVsy6rJi+rJi2rJpk69IWQbSZkuwHI32Xi8E/SXMqmrJqsFM1iOuDr/mrP1dUdMfyPiD5dIZq8EMR3hajbFQZ8ZPCPxWdAxIoC/FLU41PNDcA/zaYQzTIU/FTUuKv+RuCf3g2pb/iZqHHgbwz+aTKGTwffj4Rh2mH4yLzsakjq8g+X53w9+JDuZVcvXQjg1Y4+fJWNi3U+wzeDr7KyecLtGL4VfDUVJSZ7OznDt4avkptsrHUM3wl8dRcsdARkDN8Z/D7PuzrTEbBh+E7hQzZY+AnDdw7/+PzWJ8EISBm+F/iQ1Hj1w/Ct4UNyjIA1w/cCH7LGCNgyfC/wIVuMAEkJ/8fPX7HCh0iMANLSERBwJiEe+MfnN9lhBJBOO0rAPxHxwO9zVQD1nP9VgJIQA3x9AQR/uJcEqMwdvp4AotXOmIBPEfOE/4QWQLjUxAi4KGEG8HECiNf5WAFnImYC31pAiIcsXQG9hJnAtxIQ6gnXRIDK1OE/vRoKCLm9YCMAK4EKvpGA0Hs7tgKuiaCEry2AYmPNlYBLEqjhawmg2tV0KeBUxBTgowVQbin7EACZAnyUAOr9fF8CsCJ8wrcTEOhlim8BYyJ8wzcXEPBNVigBXyWEgG8mIPBrxJACVELBf9QWQPAOl0JALyEAfD0BRC/QqQR8L8IdfLwAwuoFagHnEtzCxwkgLh2ZjgD38B9f37EC6Op2YoaPFEBbNBXjtKPgP5aaAigq1mKGryWAqlyQbsXjHz5aAGWtZszwUQKoC2Xnvs4fg+9GgOdazbBPumHh2wsIUCgbM3w7AYGqlMPs79DAfzAWELBEPGb4ZgIC1+fPZVfTBL6+AILDETHD1xNAdDLF+IXKDODjBRAeC4oZPk4A8ZmsKb5GdAVfWwDFsaCY4WsJoDqTda2KYc7wHwqkAMoDcWPlI3OHjxJAfRoxZvhYAR3laUTKoinf8B+K9w4jQFIeBY0YPkRiBGznfA53wvCP98V+ixDQt+1g+O7hQ9YYATnD9wIfkmMEpAzfC3xIihGQMHwv8CG4L+gO3YIYvlv4+A95D62aGL47+BD8h1uhT9bQqonhu4Hf3Rd7vd5jQ58shm8PH7f6uSAgKTTuAoa/H7v6zRq+QZMyhm8FH2LX6G1oUsbwzeDbtTAZBCy/m4oY/v7a1OOmux50iGP4WvBxT72aEjKGj4bvp5seSGD4RPDVgA5xQ08Uhv//nO+3meeJhCU0KWP4n6sdZ3+4miJWl+6GG3vICt/Q+YuEBPpkKRE3tLeTGz/hehKxgFZN0C0o5i1l+JPV3lgLPaBbEDSsgZ4p0LYDOkdA8wL4fv4cSkegegFeoMM73OFKTyd1tfPgwYMHjyjGH2AgB6GQ1D4wAAAAAElFTkSuQmCC","vod_active":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFjElEQVR42u2da1cTVxSG/RF8zlfF0must9obUqqACOHijYjKJbEI1iAUaNOrrW2FsFb+D9/zJ/hGIIGQRKKZb7O7duZgu6rL2ZOcmT0z7Het9w88b9bkzDn7zHvsmEgkEolEGmUkMhFjei1en17L1qdXN+pTq5v1qdVaffKZWZ98BvWJvxt+OfEXvLynfPdPy3eeWh5/Ci/G/7B8+3fL8SeWx55Abew3qN1C/2r5JvoXqN1A/wwH19E/wcG1Q/8IB6PoNByMpOE5evgHy0PfK6/A89iKWY2t1KqDy5vVweWN6sBStjqwFK9eXYr4G3oy02YkMikjkckZ02tQb3gV6lPKCN7/8KGKHly2PLBk+Sr6O3Su0r+YqvQvtvkI/HrESGayRiJjGokMhBg+VPoXLV9ZMCtXFrKVvoUIN/y0kVTgjw58y33ox2al93Hae/D316NGcj1nJBX4owkfKr3oeSj3zufKPfNRr+DHjeS6KfBfwYdyDzplli+n4m7DTxnJdRD4r8GH8mX0IyhfepQS+HzwoXzpW3TKjceOwKfBh/2v0Q/jOv9w5ZnvDD7sdz8097vnojqWmrLacQ4f9rvnYP+ruZyOdb7Abw6+5a7ZdCtvuKbAbwk+lLpmzVLXg0gzeztZgd8yfCh1PYDSxQfZZjbWTIGvBT6ULs6Ypc4Z+gae2tUU+HrgQ6mz4ZSTAHICXyt8KH35TY4KPyLwtcNveO+L+/Z/xuokS+Drh4+2fztWx4gCXz98dJYQQOMMV+Drhw97nyc37AOwDtAFvn746E1KADVO+KiQwoe9zxI1+wCYR0cOFUL4aJMSAOtj5/8KEXzY+3Qa7ANgfua/SWGBv0sNgPMP920KOvzdC4QAuFc7FAUV/u6FKUIAzEtNqoIInx4A4zrfqYIEf/eTSUIAzC9ZzSgo8OkBML7htiK/w989TwmAeXuhVfkZfvH8BDEAxr0dXfIj/OI5SgDMG2s65Tf4xXP37APg3tV0Q36BXzxLDYBxS9kt+QF+8exdQgDM+/luixM+PQDGwxSvxAG/eIYSAPNJlpfyGn7xzB1iAIzHiBzyCn7hNCUA5jNcLnkBv3B63D4A7gN0brkJv/AxJQDm6QU/yC34xAB4R0d8EYBL8AunbhMDYJzbCTN8WgDMQ1NhfOwcwi+cilMC4J1YCzP8QpQSAPO4oOfgPYS/Ex2jBMA7qxlm+DsfEQLgHpQN+jr/bfCJAfBOKbsKnhn+zoe3CAEwj4iHGb6DAPjm810B7xP4Ox/cpATAezkizPBpATBfjgjKrmYz8LdpAfDeTAkz/O33bxACYL6Z0iz4IMAnBcB9LSjM8Lffu04IgPlOlh+PEXXBpwfAeCcrzPC3371GCID5Qpwt+ADDdxAA34W4N4+PzIQC/nYHKQDe24hhhp/vGCUEYH0/n+02IufQlNvw8x2j9he1VXkB21XQEMOH/Dsj9p8qUM0Rgb4K6lP46E1KABsC3xX4kD85Yv+5GtWZIvD1w4f8yeEsJYC4wHcFPuTbh+0/WYZtQQLfFfiQbx+ifUFXtQUJfL3w6R/yVlVNAl8ffNhqH0o5CaBNVTUJfD3wza0TMWfdY6onS+C3Dh+2TsScfby7EUDfQkT1ZAn81uDjr7+5wjcsKRP4LcFHt1b0pkrKBH5z8FurMGkE0DMfVSVlAt8ZfHPreExPux42xAl8R/Bh63hMb6seNsQJfDJ8d9r0sCFO4DPBPxQ2xKmSMoH/+jPf3TLPVyF0z0WxpEzg/7va0faH6yiIrtm06sk6yi9Z3hc6/1dYUoY9Waqq6Sjt7WSbfsN1JYjOmTasasK2oDBvKeOupuONNa+FbUFYWIOdKVjbgc0RWF6A388PwugITi/gATqe4eIxIp5kkQ9TRCKRSCQi6h93ykNdI0zohwAAAABJRU5ErkJggg==","mine":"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","mine_active":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGHElEQVR42u2dW28bRRTH+yHybClpLk1qm0tsCQnxCpHKBwCB37m8+RUZ8QWgqqWGNuFS2jRt4oSGJthGyKpQwTI0AoFAIFFX8FCgoW8WtJvdPYPOet3cSHLGnrMzG8+R/lLeHP3+u2dmzhntOXbMhg0bNmzYUBjZipPIVJxcpuIUM2Wnlik7zUzZaWXKDmTKjsh86ojJ7VrbqSdXUZtbur5TT6A+2aWVth7v6NoufbwpHtut5Y7cQOmlQJBeclvpJbeZLrm1dMktpktuLlVyE2ZDrzoD2YqTz1acRqbiiEDl/5HZ8LdU2lIKtRiokVp086lFd8Ak8Ils1SlmKw5kO+CPJvztgtSCW0wuaH4rslWnkK22wfcRfJFacEWyLUguuAUd4CezVaeRrbbB9yn8tq4GaiSvupNRwc8FT72F34HfESSvuDlu+PkAvIW/G75IXnHFybbyFr4++KG8PEfasfBp8MXJ+UA5lQuuzfly8FEwMe9NqjDA7nbk4YsJ1GWvoWKfb+F3B7+jQi8nXLDwe4KPgok5L9GNAUULv2f4YmIuULGbwhpY+Ergo2B8zqMX8MKqpoWvBr4YR12SOBsc8ZKyDvioBhV+wsJXDr+jwxfjsJNl4auHj8pRDCiaCv/lG66Y/cUX63+DuP9QCB/awr9vbYCY/dkXL9U8U+GL8YuE3VDYwzUK/ut1N4BODTTjtZueafDFiYtejWJA0yT4pTu+6DYWm75J8FFNigEtE+A/s7op9dQf9DY8vWIEfFSLYoARV0dUwN9uggHwxYmPPKAYEOu0s286uu3rhh/ocAMMWHC54tUvPK3wSQbo3mqqTD17UtE90ApfzgBN+3zuePFzTxv8sQtUAzSdcPGQxR0zP/na4NMM0Fhe4Ew/29OQLvhjF3w5A6Ku7WBJgTvuPxDa4EsZoKOw5vO/AMFv6II/9iHRAF1VzcgM0ASfZIDOknJkKUgTfKIB+ur5WDKIZBHWBF/OAA3NFKznc8f5H0Eb/FGyAZo6WdhM4Y4XPvO1wR/9gGKA5jYiZxr65h5ohS9tgI4eLnayuOKVG75W+FIG6GygYydLdSz8Ctrhkw0w4faCylS0J/Vogj/6PsEAU66OYBtRhQkI/6mSGfBpBhh2bwc7WXFPOx34I9IGGHJpCjtZeICSeepNWHB3w5czwMAba9hMwXo+moElhUcXsx60T7h4yNK9zz8I/sh7VAP667pgZPBpBlj4bPDJBlj4PPBJBlj4fPBHZqkGWPgs8GkGaID/fNkTZ37wRf0vEBvh7oajE7bxrxD1P0Cc/s4XUyvRwx+WNoAZPoJf+z2CPuQ+sXoHxNS16ODLGcAM/61bfiQ9YMqbUaj7kcCnG8AMH9ONaXH6W58d/vAMxYAInnxTo1AHVvgkA7hzvglp56B0NLXMB1/eAMW7HZ0LLnlhbgIb/OEZkDCAYasZl3humQf+8fNUAxgOWSYuvPvFO+vAAp9mANMJFw9ZcYmv7gILfAkD1JcX8IQbl8ATMwd8ogE8tR0/Pi9A8L9ywD9+jmgAR2Etjgaohk8ygKuqia91bFLQP4IFPtUA4Cgp1/+Mzyvw5V1ggT90DoBiQIujnn/m+/hsQ99eBw74qBbFgCZHM+XUWnwOYs+WWOCLoXfh8I91hGM7WDpZa7+Zn4au3wYu+KgaxYAiVxvx1Kr5xbgdT79a+KgixYAcZw/3za/NXQveuAmc8FGHf7IMpwXZBjoLfDE0DbQv6IbTgix8tfDpH/IORzVZ+Orgo/IyBgyEo5osfDXwYXAa5GaPhXOyLPze4YvBaZD7eDcGDikL52RZ+L3Bx6e/u4FvOKTMwu8JPqq3QW/hkDILvzv4vY0wCQ2YDIeUWfhy8GHwLKiZrocT4ix8Kfhi8CyonaqHE+IsfDJ8nml6OCHOwtcE/5EJ814uHFJm4e/N+bzDPDuBE+JwSJmFv7XbUbbgShlx2SuEc7L6+ZAV/UDnHSbMeQmckxWOauqn2k6x6xMuR+CcLBzVhNOCjnJJGaua0oW1yM245CVwYA3OTMGxHTg5AocX4PfzYwAf8PYCNtCxh4ttROxkDZn0tNuwYcOGjSMR/wEUmvORg37bZQAAAABJRU5ErkJggg==","avatar":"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"};

  var ONE_KEY = 'l*bv%Ziq000Biaog';
  var ONE_IV = '8597506002939249';
  var ONE_SALT = 'm4n2hjPeYWkD6tFpqKF^3HO^h24P@idT';
  var ONE_VER = '1.6.0';
  var ONE_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  var ONE_SEEDS = [
    'https://api.2b37894.com',
    'https://api.35a46dd.com',
    'https://api.43b8477.com',
    'https://api.5ce3771.com',
    'https://api.61c76a0.com',
    'https://api.632d809.com',
    'https://api.3459381.com',
    'https://api.em1oifd0.com',
    'https://api.j7y675.com'
  ];
  var ONE_PLAIN_IMGS = [
    'https://imgpw807.s7n7ue8.com',
    'https://imgpw807.2u7qzt7.com',
    'https://img807.hkq57tt.com'
  ];
  var ONE_ENC_IMGS = ['gdliren123.com', 'u3wwetf.com', 'm6qzbb4.com', 'bdsy56.com', 'gzjsqx.com', 'k8b3rsp.com'];
  var ONE_BAD_HOSTS = ['imgsu807.hkq57tt.com'];
  var ONE_BAD_VIDEO_HOSTS = ['imgsu807.hkq57tt.com', 'vd.47d1fc4.com', 'pwavddl.t556wzr.com'];
  var ONE_FALLBACK_VIDEO_HOSTS = [
    'https://46e9nz.mfpt8g.com',
    'https://f86xxm.upmf83.com',
    'https://bcem5f.scycjz.com',
    'https://b9xew3.fwn9vj.com',
    'https://9wf1ah11v16d.k6fpusvn.com',
    'https://5vkrue11v16d.4fc8gwzv.com'
  ];

  var KEY_SES = 'one_app_session_v1';
  var KEY_FAV = 'one_app_fav_v1';
  var KEY_HIS = 'one_app_his_v1';
  var KEY_SEA = 'one_app_sea_v1';

  /* Local 96x96 PNG icons (100% self-contained, zero external icon host dependency) */
  var _iconCache = {};
  function localIcon(name){
    name = String(name || 'home');
    if(_iconCache[name]) return _iconCache[name];
    var b64 = ICON_B64[name] || ICON_B64.home;
    var hikerPath = DIR + '/icons/' + name + '.png';
    try{
      if(typeof getPath === 'function' && typeof Packages !== 'undefined'){
        var realPath = String(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new Packages.java.io.File(realPath);
          if(!f.exists() || Number(f.length()) < 100){
            var parent = f.getParentFile();
            if(parent && !parent.exists()) parent.mkdirs();
            var bytes = Packages.android.util.Base64.decode(b64, 0);
            var fos = new Packages.java.io.FileOutputStream(f);
            try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(e0){} }
          }
          if(f.exists() && Number(f.length()) >= 100){
            _iconCache[name] = 'file://' + realPath;
            return _iconCache[name];
          }
        }
      }
    }catch(e){}
    _iconCache[name] = 'data:image/png;base64,' + b64;
    return _iconCache[name];
  }

  /* Pure Rhino-Safe Java Crypto (Packages.javax.crypto + Packages.android.util.Base64) with Node fallback */
  function md5Hex(str){
    str = String(str || '');
    if(typeof __nodeMd5 === 'function') return __nodeMd5(str);
    if(typeof md5 === 'function') return String(md5(str)).toLowerCase();
    var md = Packages.java.security.MessageDigest.getInstance('MD5');
    var dig = md.digest(new Packages.java.lang.String(str).getBytes('UTF-8'));
    var hex = [];
    for(var i=0;i<dig.length;i++){
      var b = dig[i] & 255;
      hex.push((b < 16 ? '0' : '') + b.toString(16));
    }
    return hex.join('');
  }
  function aesEncrypt(plain){
    if(!plain) return '';
    if(typeof __nodeAesEnc === 'function') return __nodeAesEnc(String(plain), ONE_KEY, ONE_IV);
    var kb = new Packages.java.lang.String(ONE_KEY).getBytes('UTF-8');
    var ib = new Packages.java.lang.String(ONE_IV).getBytes('UTF-8');
    var cipher = Packages.javax.crypto.Cipher.getInstance('AES/CBC/PKCS5Padding');
    cipher.init(Packages.javax.crypto.Cipher.ENCRYPT_MODE, new Packages.javax.crypto.spec.SecretKeySpec(kb, 'AES'), new Packages.javax.crypto.spec.IvParameterSpec(ib));
    var enc = cipher.doFinal(new Packages.java.lang.String(String(plain)).getBytes('UTF-8'));
    return String(Packages.android.util.Base64.encodeToString(enc, Packages.android.util.Base64.NO_WRAP));
  }
  function aesDecrypt(b64){
    var s = String(b64 || '').trim();
    if(!s) return '';
    if(s.charAt(0) === '{') return s;
    if(typeof __nodeAesDec === 'function') return __nodeAesDec(s, ONE_KEY, ONE_IV);
    var kb = new Packages.java.lang.String(ONE_KEY).getBytes('UTF-8');
    var ib = new Packages.java.lang.String(ONE_IV).getBytes('UTF-8');
    var cipher = Packages.javax.crypto.Cipher.getInstance('AES/CBC/PKCS5Padding');
    cipher.init(Packages.javax.crypto.Cipher.DECRYPT_MODE, new Packages.javax.crypto.spec.SecretKeySpec(kb, 'AES'), new Packages.javax.crypto.spec.IvParameterSpec(ib));
    var dec = cipher.doFinal(Packages.android.util.Base64.decode(s, Packages.android.util.Base64.DEFAULT));
    return String(new Packages.java.lang.String(dec, 'UTF-8'));
  }

  function clean(s){
    if(s == null) return '';
    return String(s).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;/g, "'").replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/\s+/g, ' ').trim();
  }
  function genUuid(){
    var hex = '0123456789abcdef', out = '';
    for(var i=0;i<32;i++){
      if(i===8||i===12||i===16||i===20) out += '-';
      out += hex.charAt(Math.floor(Math.random() * 16));
    }
    return out;
  }

  /* Session & v2.5 API Engine */
  function getSession(){
    try{
      var raw = getItem(KEY_SES, '');
      if(raw){
        var s = JSON.parse(raw);
        if(s && s.uuid){
          if(!Array.isArray(s.audl)) s.audl = [];
          if(!Array.isArray(s.audio_hls)) s.audio_hls = [];
          return s;
        }
      }
    }catch(e){}
    var init = { uuid: genUuid(), host: '', token: '', api: [], fimg: [], resource: [], video: [], video_hls: [], audio: [], audio_hls: [], audl: [], vplay: [], vdl: [] };
    try{ setItem(KEY_SES, JSON.stringify(init)); }catch(e2){}
    return init;
  }
  function saveSession(s){
    try{ setItem(KEY_SES, JSON.stringify(s)); }catch(e){}
  }
  function buildHeaders(ses, tok){
    var ts = String(Math.floor(Date.now() / 1000));
    var sign = md5Hex(md5Hex('0.0.0.0.3.' + ts + '..' + ses.uuid) + ONE_SALT);
    return {
      'platform': '3',
      'uuid': ses.uuid,
      'timestamp': ts,
      'token': tok !== undefined ? tok : (ses.token || ''),
      'app-version': ONE_VER,
      'sign': sign,
      'user-key': '',
      'ip': '0.0.0.0',
      'User-Agent': ONE_UA,
      'Accept': '*/*',
      'Content-Type': 'application/x-www-form-urlencoded'
    };
  }
  function apiHosts(ses){
    var out = [];
    function add(h){ h = String(h || '').replace(/\/+$/, ''); if(h && out.indexOf(h) < 0) out.push(h); }
    add(ses.host);
    if(Array.isArray(ses.api)) for(var i=0;i<ses.api.length;i++) add(ses.api[i]);
    for(var j=0;j<ONE_SEEDS.length;j++) add(ONE_SEEDS[j]);
    return out;
  }
  function postRaw(host, apiPath, params, ses, tok){
    var qs = '';
    if(params && typeof params === 'object'){
      var parts = [];
      Object.keys(params).forEach(function(k){
        var v = params[k];
        if(v !== undefined && v !== null && String(v) !== '') parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v)));
      });
      qs = parts.join('&');
    }else if(typeof params === 'string'){
      qs = params;
    }
    var body = qs ? aesEncrypt(qs) : '';
    var url = String(host).replace(/\/+$/, '') + '/v2.5/' + apiPath;
    var raw = String(fetch(url, { method: 'POST', headers: buildHeaders(ses, tok), body: body, rejectCoding: true, timeout: 10000 }) || '').trim();
    if(!raw) return null;
    try{
      var plain = aesDecrypt(raw);
      return plain ? JSON.parse(plain) : null;
    }catch(e){ return null; }
  }
  function bootstrap(force){
    var ses = getSession();
    if(!force && ses.token && ses.host) return ses;
    var hosts = apiHosts(ses);
    for(var i=0;i<Math.min(hosts.length, 6);i++){
      try{
        var r = postRaw(hosts[i], 'bootstrap', null, ses, '');
        if(r && Number(r.code) === 200 && r.data){
          var dd = r.data;
          ses.host = hosts[i];
          ses.token = (dd.user && dd.user.token) ? dd.user.token : '';
          if(dd.domain){
            var dom = dd.domain;
            if(Array.isArray(dom.api) && dom.api.length) ses.api = dom.api;
            if(Array.isArray(dom.flutter_img) && dom.flutter_img.length) ses.fimg = dom.flutter_img;
            if(Array.isArray(dom.resource) && dom.resource.length) ses.resource = dom.resource;
            if(Array.isArray(dom.video) && dom.video.length) ses.video = dom.video;
            if(Array.isArray(dom.video_hls) && dom.video_hls.length) ses.video_hls = dom.video_hls;
            if(Array.isArray(dom.audio) && dom.audio.length) ses.audio = dom.audio;
            if(Array.isArray(dom.audio_hls) && dom.audio_hls.length) ses.audio_hls = dom.audio_hls;
            if(Array.isArray(dom.audio_download) && dom.audio_download.length) ses.audl = dom.audio_download;
            if(Array.isArray(dom.flutter_video_play) && dom.flutter_video_play.length) ses.vplay = dom.flutter_video_play;
            if(Array.isArray(dom.flutter_video_download) && dom.flutter_video_download.length) ses.vdl = dom.flutter_video_download;
          }
          saveSession(ses);
          return ses;
        }
      }catch(e){}
    }
    return ses;
  }
  function callApi(apiPath, params){
    var ses = bootstrap(false);
    if(!ses.host || !ses.token) return null;
    for(var round=0;round<2;round++){
      var needRefresh = false;
      var hosts = apiHosts(ses);
      for(var i=0;i<Math.min(hosts.length, 3);i++){
        try{
          var r = postRaw(hosts[i], apiPath, params, ses);
          if(!r) continue;
          var code = Number(r.code || 0);
          if(code === 200){
            if(ses.host !== hosts[i]){ ses.host = hosts[i]; saveSession(ses); }
            return r.data;
          }
          if(code === 401){ needRefresh = true; break; }
          if(code >= 400) return null;
        }catch(e){}
      }
      if(needRefresh && round === 0){ ses = bootstrap(true); continue; }
      break;
    }
    return null;
  }

  /* Smart Plain-Image & Multi-Line Video Resolvers (from ONE一个书源) */
  function imgHosts(){
    var ses = getSession(), out = [];
    function addArr(arr){
      if(!Array.isArray(arr)) return;
      for(var i=0;i<arr.length;i++){
        var h = String(arr[i] || '').replace(/\/+$/, '');
        if(!h || out.indexOf(h) >= 0) continue;
        var bad = false;
        for(var b=0;b<ONE_BAD_HOSTS.length;b++) if(h.indexOf(ONE_BAD_HOSTS[b]) >= 0){ bad = true; break; }
        if(!bad) out.push(h);
      }
    }
    addArr(ses.fimg); addArr(ses.resource); addArr(ONE_PLAIN_IMGS);
    return out.length ? out : ['https://img807.hkq57tt.com'];
  }
  function absImg(p){
    if(!p) return '';
    p = String(p).trim();
    var hosts = imgHosts();
    function pick(str){
      var h = 0;
      for(var i=0;i<str.length;i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
      return hosts[h % hosts.length];
    }
    if(/^https?:\/\//i.test(p)){
      for(var i=0;i<ONE_ENC_IMGS.length;i++){
        if(p.indexOf(ONE_ENC_IMGS[i]) >= 0){
          var m = p.match(/^https?:\/\/[^\/]+(\/.*)$/);
          var rel = m ? m[1] : ('/' + p);
          return pick(rel) + rel;
        }
      }
      for(var b=0;b<ONE_BAD_HOSTS.length;b++){
        if(p.indexOf(ONE_BAD_HOSTS[b]) >= 0){
          var m2 = p.match(/^https?:\/\/[^\/]+(\/.*)$/);
          var rel2 = m2 ? m2[1] : ('/' + p);
          return pick(rel2) + rel2;
        }
      }
      return p;
    }
    return pick(p) + (p.charAt(0) === '/' ? '' : '/') + p;
  }
  function bestImg(a, fallback){
    if(typeof a === 'string') return absImg(a) || fallback || '';
    if(!a || typeof a !== 'object') return fallback || '';
    var cands = [a.thumbnail, a.thumb, a.video_cover, a.cover, a.thumb_tiny];
    if(Array.isArray(a.multi_pic_thumbnail)) cands = cands.concat(a.multi_pic_thumbnail);
    if(Array.isArray(a.thumbnail_list)) cands = cands.concat(a.thumbnail_list);
    var gif = '';
    for(var i=0;i<cands.length;i++){
      var u = absImg(cands[i]);
      if(!u) continue;
      if(/\.gif(\?|$)/i.test(u)){ if(!gif) gif = u; continue; }
      return u;
    }
    return gif || fallback || '';
  }

  function isBadVideoHost(h){
    var s = String(h || '').toLowerCase();
    for(var i=0;i<ONE_BAD_VIDEO_HOSTS.length;i++){
      if(s.indexOf(ONE_BAD_VIDEO_HOSTS[i]) >= 0) return true;
    }
    return false;
  }
  function collectMediaHosts(lists, withPreferred, withFallback){
    var out = [];
    function pushHost(h){
      var s = String(h || '').trim().replace(/\/+$/, '');
      if(!s || !/^https?:\/\//i.test(s) || isBadVideoHost(s) || out.indexOf(s) >= 0) return;
      out.push(s);
    }
    if(withPreferred){
      try{
        var cached = String(getItem('one_vod_domain_v1', '') || '').trim();
        if(cached) pushHost(cached);
      }catch(e){}
    }
    if(Array.isArray(lists)){
      for(var i=0;i<lists.length;i++){
        var arr = lists[i];
        if(!Array.isArray(arr)) continue;
        for(var j=0;j<arr.length;j++) pushHost(arr[j]);
      }
    }
    if(withFallback){
      for(var k=0;k<ONE_FALLBACK_VIDEO_HOSTS.length;k++) pushHost(ONE_FALLBACK_VIDEO_HOSTS[k]);
    }
    return out;
  }
  function videoHosts(){
    var ses = getSession();
    return collectMediaHosts([ses.video, ses.vplay, ses.vdl, ses.audl, ses.audio], true, true);
  }
  function audioHosts(){
    var ses = getSession();
    return collectMediaHosts([ses.audl, ses.audio, ses.video, ses.vplay, ses.vdl], true, true);
  }
  function hlsHosts(isAudio){
    var ses = getSession();
    var arr = collectMediaHosts(isAudio ? [ses.audio_hls, ses.video_hls] : [ses.video_hls, ses.audio_hls], false, false);
    return arr.length ? arr : videoHosts();
  }
  function isAudioUrl(u){
    return /\.(mp3|m4a|aac|ogg|wav|flac)(\?|$)/i.test(String(u || ''));
  }
  function isAudioItem(a){
    if(!a || typeof a !== 'object') return false;
    var mid = Number(a.model_id || 0);
    if(mid === 5) return true;
    var hasAudio = !!(a.audio_download || a.audio_file || a.audio_hls || isAudioUrl(a.video_download));
    var hasVideo = !!(a.video_file || a.video_hls || a.video_hls_h265 || (a.video_download && !isAudioUrl(a.video_download)));
    return hasAudio && !hasVideo;
  }
  function absVideo(path, kind){
    if(!path) return '';
    var p = String(path).trim();
    if(!p) return '';
    if(/^https?:\/\//i.test(p)) return p;
    var hosts = (kind === 'hls') ? hlsHosts(false) : (kind === 'audio_hls' ? hlsHosts(true) : (kind === 'audio' ? audioHosts() : videoHosts()));
    var host = String(hosts[0] || '').replace(/\/+$/, '');
    return host + (p.charAt(0) === '/' ? '' : '/') + p;
  }
  function directPlayUrl(u, isAudio){
    var s = String(u || '').trim();
    if(!s) return '';
    if(s.indexOf('#isVideo=true#') >= 0 || s.indexOf('#isMusic=true#') >= 0) return s;
    return s + ((isAudio || isAudioUrl(s)) ? '#isMusic=true#' : '#isVideo=true#');
  }
  function normalizeLines(linesOrCandidates, isAudio){
    var list = Array.isArray(linesOrCandidates) ? linesOrCandidates : [linesOrCandidates];
    var out = [], seen = {};
    var vHs = videoHosts(), aHs = audioHosts();
    function addLine(name, url, kind){
      var u = String(url || '').trim();
      if(!u || u.toLowerCase().indexOf('/encry/') >= 0 || seen[u]) return;
      seen[u] = true;
      out.push({ name: String(name || '线路'), url: u, kind: kind || ((isAudio || isAudioUrl(u)) ? 'audio' : 'video') });
    }
    for(var i=0;i<list.length;i++){
      var it = list[i];
      if(!it) continue;
      if(typeof it === 'object' && it.url){
        addLine(it.name || ('线路' + (out.length + 1)), it.url, it.kind);
        continue;
      }
      var p = String(it || '').trim();
      if(!p || p.toLowerCase().indexOf('/encry/') >= 0) continue;
      if(/^https?:\/\//i.test(p)){
        addLine('直连线路', p, (isAudio || isAudioUrl(p)) ? 'audio' : (/\.m3u8(\?|$)/i.test(p) ? 'hls' : 'video'));
      }else if(/\.m3u8(\?|$)/i.test(p)){
        var hPool = hlsHosts(!!isAudio);
        for(var hi=0;hi<Math.min(3, hPool.length);hi++){
          var hu = String(hPool[hi] || '').replace(/\/+$/, '') + (p.charAt(0) === '/' ? '' : '/') + p;
          addLine('HLS线路' + (hi + 1), hu, 'hls');
        }
      }else{
        var aud = !!(isAudio || isAudioUrl(p));
        var pool = aud ? aHs : vHs;
        for(var vi=0;vi<Math.min(4, pool.length);vi++){
          var vu = String(pool[vi] || '').replace(/\/+$/, '') + (p.charAt(0) === '/' ? '' : '/') + p;
          addLine((aud ? '音频线路' : 'MP4线路') + (vi + 1), vu, aud ? 'audio' : 'video');
        }
      }
    }
    return out;
  }

  /* Zero-blocking direct play resolver (returns plain URL + #isVideo=true# / #isMusic=true#, NEVER probes on click) */
  function resolveDirectPlay(candidates, lineIdx, isAudio){
    var lines = normalizeLines(candidates, isAudio);
    if(!lines.length) return 'toast://暂无可直连播放的线路';
    var idx = Math.max(0, Number(lineIdx || 0)) % lines.length;
    var chosen = lines[idx];
    return directPlayUrl(chosen.url, !!(isAudio || chosen.kind === 'audio'));
  }

  /* Standard Hiker multi-line PlayModel JSON ({urls, names}, plain URLs without tags) */
  function buildMultiLinePlay(linesOrCandidates, isAudio){
    var lines = normalizeLines(linesOrCandidates, isAudio);
    if(!lines.length) return 'toast://暂无可用播放线路';
    var urls = [], names = [];
    for(var i=0;i<lines.length;i++){
      urls.push(lines[i].url);
      names.push(lines[i].name);
    }
    if(urls.length === 1) return directPlayUrl(urls[0], !!(isAudio || lines[0].kind === 'audio'));
    return JSON.stringify({ urls: urls, names: names });
  }

  /* On-demand concurrent CDN speed probe (only invoked when user taps probe button) */
  function probeFastestVodHost(samplePath){
    var p = String(samplePath || '').trim();
    if(!p || p.toLowerCase().indexOf('/encry/') >= 0 || /^https?:\/\//i.test(p)){
      return 'toast://当前视频为独立直链，无需切换节点';
    }
    var hosts = collectMediaHosts([getSession().video, getSession().vplay, getSession().vdl, getSession().audl, getSession().audio], false, true).slice(0, 6);
    if(!hosts.length) return 'toast://暂无可测速节点';
    var rel = (p.charAt(0) === '/' ? '' : '/') + p;
    var hdr = { 'User-Agent': ONE_UA };
    function isOkRes(r){
      if(!r) return false;
      var code = Number(r.statusCode || 0);
      if(code !== 200 && code !== 206) return false;
      var hs = r.headers || {};
      var ct = String(hs['content-type'] || hs['Content-Type'] || '').toLowerCase();
      return ct.indexOf('text/html') < 0 && ct.indexOf('application/json') < 0;
    }
    var winner = '';
    if(typeof batchFetch === 'function'){
      try{
        var tasks = hosts.map(function(h){
          return { url: h + rel, options: { method: 'HEAD', withStatusCode: true, timeout: 2500, headers: hdr } };
        });
        var results = batchFetch(tasks);
        if(Array.isArray(results)){
          for(var i=0;i<results.length;i++){
            var raw = results[i];
            var parsed = null;
            try{ parsed = typeof raw === 'string' ? JSON.parse(raw) : raw; }catch(pe){}
            if(isOkRes(parsed)){ winner = hosts[i]; break; }
          }
        }
      }catch(e){}
    }
    if(!winner && typeof fetch === 'function'){
      for(var j=0;j<hosts.length;j++){
        try{
          var r = fetch(hosts[j] + rel, { method: 'HEAD', withStatusCode: true, timeout: 2000, headers: hdr });
          var pr = typeof r === 'string' ? JSON.parse(r) : r;
          if(isOkRes(pr)){ winner = hosts[j]; break; }
        }catch(e2){}
      }
    }
    if(winner){
      try{ setItem('one_vod_domain_v1', winner); }catch(e3){}
      try{ if(typeof refreshPage === 'function') refreshPage(false); }catch(e4){}
      return 'toast://已优选节点：' + winner.replace(/^https?:\/\//i, '');
    }
    return 'toast://测速未发现更优节点，保留当前默认线路';
  }

  /* Book-source upgraded HTML5 player (MP4/Audio instant start, lazy-loaded hls.js, auto-failover + stall guard) */
  function openWebPlayer(linesOrCandidates, title, poster, isAudio){
    var lines = normalizeLines(linesOrCandidates, isAudio);
    if(!lines.length) return 'toast://暂无可用播放线路';
    var safeTitle = String(title || 'ONE 播放器').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    var pAttr = poster ? (' poster="' + String(poster).replace(/"/g, '&quot;') + '"') : '';
    var html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + safeTitle + '</title>' +
      '<style>body{margin:0;background:#000;color:#fff;font-family:sans-serif;display:flex;flex-direction:column;min-height:100vh}' +
      'video{width:100%;max-height:70vh;background:#000}.info{padding:12px;font-size:14px;word-break:break-all;color:#ccc}' +
      '.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.btn{padding:6px 12px;border-radius:16px;background:#222;color:#ddd;border:1px solid #444;font-size:12px}' +
      '.btn.on{background:#fa7298;color:#fff;border-color:#fa7298}.btn.act{background:#1e90ff;color:#fff;border-color:#1e90ff}</style></head><body>' +
      '<video id="v" controls autoplay playsinline webkit-playsinline preload="auto"' + pAttr + '></video>' +
      '<div class="info"><div>' + safeTitle + '</div><div id="tabs" class="tabs"></div>' +
      '<div id="st" style="font-size:12px;color:#fa7298;margin-bottom:6px"></div>' +
      '<div id="u" style="font-size:11px;color:#888"></div></div>' +
      '<script>var L=' + JSON.stringify(lines) + ';var v=document.getElementById("v");var cur=0;var h=null;var tmr=null;var hlsLoading=false;' +
      'function clearG(){if(tmr){clearTimeout(tmr);tmr=null;}if(h){try{h.destroy();}catch(e){}h=null;}}' +
      'function setSt(t){document.getElementById("st").textContent=t;}' +
      'function loadHlsJs(cb){if(window.Hls){cb();return;}if(hlsLoading)return;hlsLoading=true;var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js";s.onload=function(){hlsLoading=false;cb();};s.onerror=function(){hlsLoading=false;setSt("HLS组件加载失败，尝试切换下条线路");playIdx(cur+1);};document.head.appendChild(s);}' +
      'function playIdx(i){clearG();if(i>=L.length){setSt("所有线路加载失败，可点击重连或切换直连播放器");return;}cur=i;var it=L[i];var u=it.url;' +
      'document.getElementById("u").textContent=u;setSt("正在连接："+it.name);' +
      'var bs=document.querySelectorAll(".btn.line");for(var k=0;k<bs.length;k++)bs[k].className=k===i?"btn line on":"btn line";' +
      'tmr=setTimeout(function(){if(v.readyState<2){setSt(it.name+" 响应较慢，自动切换下一线路...");playIdx(cur+1);}},12000);' +
      'if(/\\.m3u8(\\?|$)/i.test(u)&&!v.canPlayType("application/vnd.apple.mpegurl")){' +
      'loadHlsJs(function(){if(!window.Hls||!Hls.isSupported()){v.src=u;v.play().catch(function(){});return;}h=new Hls();h.on(Hls.Events.ERROR,function(ev,d){if(d&&d.fatal)playIdx(cur+1);});h.loadSource(u);h.attachMedia(v);v.play().catch(function(){});});' +
      '}else{v.src=u;v.load();var p=v.play();if(p&&p.catch)p.catch(function(){});}}' +
      'v.oncanplay=function(){if(tmr){clearTimeout(tmr);tmr=null;}};' +
      'v.onplaying=function(){if(tmr){clearTimeout(tmr);tmr=null;}setSt("正在播放："+L[cur].name);};' +
      'v.onerror=function(){playIdx(cur+1);};' +
      'var tb=document.getElementById("tabs");for(var i=0;i<L.length;i++){(function(k){var b=document.createElement("button");b.className="btn line";b.textContent=L[k].name;b.onclick=function(){playIdx(k);};tb.appendChild(b);})(i);}' +
      'var rb=document.createElement("button");rb.className="btn act";rb.textContent="↻ 重连当前";rb.onclick=function(){playIdx(cur);};tb.appendChild(rb);playIdx(0);' +
      '<\/script></body></html>';
    var playHtmlPath = DIR + '/cache_webplay.html';
    try{
      if(typeof getPath === 'function' && typeof Packages !== 'undefined'){
        var realPath = String(getPath(playHtmlPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new Packages.java.io.File(realPath);
          var parent = f.getParentFile();
          if(parent && !parent.exists()) parent.mkdirs();
          var bytes = new Packages.java.lang.String(html).getBytes('UTF-8');
          var fos = new Packages.java.io.FileOutputStream(f);
          try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(e0){} }
          if(f.exists() && Number(f.length()) > 100){
            return 'web://file://' + realPath;
          }
        }
      }
    }catch(e){}
    try{
      if(typeof writeFile === 'function' && typeof getPath === 'function'){
        writeFile(playHtmlPath, html);
        var fp = String(getPath(playHtmlPath) || '');
        if(fp) return 'web://' + (fp.indexOf('file://') === 0 ? fp : ('file://' + fp));
      }
    }catch(e2){}
    return directPlayUrl(lines[0].url, !!(isAudio || lines[0].kind === 'audio'));
  }
  function pickVideoPaths(a){
    if(!a || typeof a !== 'object') return [];
    var raw = [a.video_download, a.video_file, a.video_hls, a.video_hls_h265, a.video_mp4, a.play_url];
    var out = [];
    for(var i=0;i<raw.length;i++){
      var v = String(raw[i] || '').trim();
      if(v && v.length > 4 && v.toLowerCase().indexOf('/encry/') < 0 && out.indexOf(v) < 0) out.push(v);
    }
    return out;
  }
  function pickAudioPaths(a){
    if(!a || typeof a !== 'object') return [];
    var raw = [a.audio_download, a.audio_file, a.audio_hls, a.audio, a.mp3];
    var out = [];
    for(var i=0;i<raw.length;i++){
      var v = String(raw[i] || '').trim();
      if(v && v.length > 4 && v.toLowerCase().indexOf('/encry/') < 0 && out.indexOf(v) < 0) out.push(v);
    }
    return out;
  }
  function isPreviewOnly(a){
    if(!a) return true;
    if(String(a.video_download || '')) return false;
    var vf = String(a.video_file || ''), pv = String(a.preview_video || '');
    if(!vf) return Boolean(pv);
    return pv === vf || /preview|sample|_pr\.mp4|-pr\.mp4/i.test(vf);
  }
  function videoLines(a){
    if(!a || typeof a !== 'object') return [];
    var lines = [], seen = {}, vHs = videoHosts(), aHs = audioHosts();
    function addPool(p, label, hosts, kind, maxN){
      if(!p) return;
      p = String(p).trim();
      if(!p || p.toLowerCase().indexOf('/encry/') >= 0) return;
      if(/^https?:\/\//i.test(p)){
        if(!seen[p]){
          seen[p] = true;
          lines.push({ name: label + '直连', url: p, kind: kind });
        }
        return;
      }
      var limit = Math.min(maxN || 4, hosts.length);
      for(var i=0;i<limit;i++){
        var u = String(hosts[i] || '').replace(/\/+$/, '') + (p.charAt(0) === '/' ? '' : '/') + p;
        if(!seen[u] && u.toLowerCase().indexOf('/encry/') < 0){
          seen[u] = true;
          lines.push({ name: label + '线路' + (i + 1), url: u, kind: kind });
        }
      }
    }
    if(isAudioItem(a)){
      addPool(a.audio_download, '音频', aHs, 'audio', 4);
      if(a.video_download && String(a.video_download) !== String(a.audio_download || '')) addPool(a.video_download, '音频', aHs, 'audio', 4);
      addPool(a.audio_file, '音频', aHs, 'audio', 4);
      addPool(a.audio_hls, '音频HLS', hlsHosts(true), 'hls', 3);
      return lines;
    }
    var prevOnly = isPreviewOnly(a);
    addPool(a.video_download, 'MP4', vHs, 'video', 4);
    if(!prevOnly && a.video_file && String(a.video_file) !== String(a.video_download || '')) addPool(a.video_file, '备用MP4', vHs, 'video', 4);
    else if(prevOnly && a.video_file) addPool(a.video_file, '预告', vHs, 'video', 4);
    if(a.audio_download) addPool(a.audio_download, '音频', aHs, 'audio', 4);
    [['video_hls','HLS','hls',false],['video_hls_h265','HLS265','hls',false],['audio_file','音频','audio',true],['audio_hls','音频HLS','hls',true]].forEach(function(pair){
      var k = pair[0], nm = pair[1], kind = pair[2], isAud = pair[3];
      if(a[k]){
        var pool = (k.indexOf('hls') >= 0) ? hlsHosts(isAud) : aHs;
        addPool(a[k], nm, pool, kind, 3);
      }
    });
    if(!lines.length && a.preview_video) addPool(a.preview_video, '预览', vHs, 'video', 4);
    return lines;
  }
  function isVideoItem(a){
    if(!a || typeof a !== 'object') return false;
    var mid = Number(a.model_id || 0);
    if(mid === 3 || mid === 5 || mid === 6) return true;
    if(a.video_download || a.video_file || a.video_hls || a.preview_video || a.audio_download || a.audio_file) return true;
    return Number(a.video_length || a.duration || 0) > 0;
  }
  function classifyVideoPart(a){
    var title = String(a.title || a.video_name || '');
    if(title.indexOf('[ONE直播') >= 0 || (/直播回放/.test(title) && /one直播/i.test(title))) return 'live';
    if(/(p站|onlyfans|fansly|faphouse|vixen|blacked|brazzers|chaturbate|推特|fansone)/i.test(title)) return 'us';
    if(/(ai短剧|短剧|探花|门事件|绿播|微密圈|抖音|快手|91|抖阴|杏吧|麻豆|天美|糖心|精东|国语|华语|国产)/i.test(title)) return 'cn';
    if(/[\u3040-\u30ff]/.test(title) || /\b[a-z]{2,5}[-_]\d{2,5}\b/i.test(title)) return 'jp';
    var text = title + ' ' + String(a.author || '');
    if(/[\u3040-\u30ff]|无码|有码|人妻|女优|痴女|素人|日系|日本|fc2|jav|中文字幕/i.test(text)) return 'jp';
    if(/pornhub|onlyfans|fansly|洋马|白人|欧美|美国/i.test(text)) return 'us';
    return 'cn';
  }
  function extractImages(a){
    var imgs = [], seen = {};
    function add(val){
      if(!val) return;
      if(typeof val === 'object') val = val.url || val.path || val.img || val.src || val.pic || val.original || '';
      var s = String(val || '').trim().replace(/^["']|["']$/g, '');
      if(!s || s.charAt(0) === '{' || s.charAt(0) === '[') return;
      var u = absImg(s);
      if(u && !seen[u]){ seen[u] = true; imgs.push(u); }
    }
    function feed(v){
      if(!v) return;
      if(Array.isArray(v)) for(var i=0;i<v.length;i++) add(v[i]);
      else if(typeof v === 'string'){
        var st = v.trim();
        if(st.charAt(0) === '['){ try{ var arr = JSON.parse(st); if(Array.isArray(arr)){ for(var j=0;j<arr.length;j++) add(arr[j]); return; } }catch(e){} }
        st.split(/[,\s]+/).forEach(function(p){ if(p.indexOf('/') >= 0 || p.indexOf('.') >= 0) add(p); });
      }
    }
    ['images','multi_pic','multi_pics','pics','pic_list','image_list','img_list','imgs','photos','gallery','album'].forEach(function(k){ feed(a[k]); });
    ['content','body','detail','description'].forEach(function(k){
      var h = String(a[k] || ''), re = /<img[^>]+(?:data-original|data-src|src)\s*=\s*["']?([^"'\s>]+)/gi, m;
      while((m = re.exec(h)) !== null) add(m[1]);
    });
    if(!imgs.length){ feed(a.multi_pic_thumbnail); feed(a.thumbnail_list); }
    return imgs;
  }

  /* Date & Storage Helpers */
  function recentDays(count){
    var out = [], d = new Date();
    for(var i=0;i<(count||30);i++){
      var dt = new Date(d.getTime() - i * 86400000);
      out.push(dt.getFullYear() + '-' + String(dt.getMonth()+1).padStart(2,'0') + '-' + String(dt.getDate()).padStart(2,'0'));
    }
    return out;
  }
  function recentMonths(count){
    var out = [], d = new Date(), y = d.getFullYear(), m = d.getMonth() + 1;
    for(var i=0;i<(count||24);i++){
      out.push(y + '-' + String(m).padStart(2,'0') + '-01');
      m -= 1; if(m <= 0){ m = 12; y -= 1; }
    }
    return out;
  }
  function readList(k){ try{ var a = JSON.parse(getItem(k, '[]') || '[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
  function writeList(k, a){ try{ setItem(k, JSON.stringify((a || []).slice(0, 150))); }catch(e){} }
  function isFav(id){ var a = readList(KEY_FAV); for(var i=0;i<a.length;i++) if(a[i] && String(a[i].id) === String(id)) return true; return false; }
  function toggleFav(item){
    var a = readList(KEY_FAV), out = [], found = false;
    for(var i=0;i<a.length;i++){
      if(a[i] && String(a[i].id) === String(item.id)){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ id: String(item.id), model_id: item.model_id || 0, title: item.title || '', img: item.img || '', author: item.author || '', time: Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function addHistory(item){
    if(!item || !item.id) return;
    var a = readList(KEY_HIS), out = [{ id: String(item.id), model_id: item.model_id || 0, title: item.title || '', img: item.img || '', author: item.author || '', time: Date.now() }];
    for(var i=0;i<a.length;i++) if(a[i] && String(a[i].id) !== String(item.id)) out.push(a[i]);
    writeList(KEY_HIS, out);
  }
  function saveSearch(kw){
    kw = clean(kw); if(!kw) return;
    var a = readList(KEY_SEA), out = [kw];
    for(var i=0;i<a.length;i++) if(a[i] && a[i] !== kw) out.push(a[i]);
    writeList(KEY_SEA, out.slice(0, 20));
  }
  function clearLocal(kind){
    if(kind === 'fav') writeList(KEY_FAV, []);
    else if(kind === 'his') writeList(KEY_HIS, []);
    else if(kind === 'sea') writeList(KEY_SEA, []);
    else if(kind === 'ses'){ try{ setItem(KEY_SES, ''); setItem('one_vod_domain_v1', ''); }catch(e){} }
  }

  /* 300s session cache for article/detail & series/chapters (mirrors book-source cache) */
  function readMemCache(key, ttlMs){
    try{
      if(typeof getMyVar !== 'function') return null;
      var raw = String(getMyVar(key, '') || '');
      if(!raw) return null;
      var obj = JSON.parse(raw);
      if(obj && obj.data && (Date.now() - Number(obj.ts || 0)) < (ttlMs || 300000)){
        return obj.data;
      }
    }catch(e){}
    return null;
  }
  function writeMemCache(key, data){
    try{
      if(typeof putMyVar === 'function' && data){
        putMyVar(key, JSON.stringify({ ts: Date.now(), data: data }));
      }
    }catch(e){}
  }
  function getArticleDetail(id){
    id = String(id || '').trim();
    if(!id) return null;
    var key = 'one_art_cache_' + id;
    var hit = readMemCache(key, 300000);
    if(hit) return hit;
    var a = callApi('article/detail', { id: id });
    if(a && typeof a === 'object') writeMemCache(key, a);
    return a;
  }
  function getSeriesChapters(sid){
    sid = String(sid || '').trim();
    if(!sid || sid === '0') return null;
    var key = 'one_ser_cache_' + sid;
    var hit = readMemCache(key, 300000);
    if(hit) return hit;
    var sd = callApi('series/chapters', { series_id: sid });
    if(sd && typeof sd === 'object') writeMemCache(key, sd);
    return sd;
  }

  /* UI Helpers (Magazine Clean Sky-Blue #1E90FF & Rose #FA7298) */
  function curPage(){ var p = Number(typeof MY_PAGE !== 'undefined' ? MY_PAGE : 1); return p > 0 ? p : 1; }
  function pageUrl(path, paged){ return 'hiker://page/' + path + '?rule=&simple=true' + (paged ? '&p=fypage' : ''); }
  function sec(title, sub){
    return {
      title: '‘‘’’<b><font color="#1E90FF">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function pill(label, active, url, col, accent){
    var fg = accent || '#1E90FF', bg = accent === '#FA7298' ? '#FFE4EC' : '#E0F2FE';
    return {
      title: active ? ('‘‘’’<b><font color="' + fg + '">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? bg : '', lineVisible: false }
    };
  }
  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '搜索 ONE 视频、图文、图集、专辑、直播',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('one_sea_kw',w);return 'hiker://page/oneSearch?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('one_sea_kw',w);if(w)$.require('oneapp').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : String(getMyVar('one_sea_kw', '') || ''), titleVisible: true, lineVisible: false }
    };
  }
  function itemTarget(a){
    return isVideoItem(a) ? pageUrl('oneVideo', true) : pageUrl('oneArticle', true);
  }
  function mediaCard(a, col){
    var img = bestImg(a, localIcon('home_active'));
    var title = clean(a.title || a.video_name || ('ONE #' + a.id));
    var desc = clean(a.subtitle || a.author || (a.published_at ? String(a.published_at).slice(0, 10) : ''));
    return {
      title: title,
      desc: desc,
      pic_url: img,
      img: img,
      col_type: col || 'movie_2',
      url: itemTarget(a),
      extra: { one_id: String(a.id), one_mid: Number(a.model_id || 0), one_img: img, pageTitle: title }
    };
  }

  /* Main Home (4-Tab: 首页日更 / 发现 / 点播 / 我的) */
  function home(){
    var d = [], pg = curPage();
    var tab = String(getMyVar('one_tab', '0') || '0');
    setPageTitle('ONE一个');
    if(pg === 1){
      d.push(searchBox(true));
      var tabs = [
        ['首页', '0', 'home'],
        ['发现', '1', 'discover'],
        ['点播', '2', 'vod'],
        ['我的', '3', 'mine']
      ];
      for(var i=0;i<tabs.length;i++){
        var on = tab === tabs[i][1];
        d.push({
          title: on ? ('‘‘’’<b><font color="' + (tabs[i][1]==='2'?'#FA7298':'#1E90FF') + '">' + tabs[i][0] + '</font></b>') : tabs[i][0],
          pic_url: localIcon(tabs[i][2] + (on ? '_active' : '')),
          col_type: 'icon_4',
          url: $('#noLoading#').lazyRule(function(v){ putMyVar('one_tab', v); refreshPage(false); return 'hiker://empty'; }, tabs[i][1]),
          extra: { lineVisible: false }
        });
      }
    }
    if(tab === '0') renderDaily(d, pg);
    else if(tab === '1') renderDiscover(d, pg);
    else if(tab === '2') renderVod(d, pg);
    else renderMine(d, pg);
    setResult(d);
  }

  /* Tab 0: 首页日更杂志流 (preserved from 一个APP.hk小程序!) */
  function renderDaily(d, pg){
    if(pg > 1) return;
    var days = recentDays(45);
    var curDay = String(getMyVar('one_day', '') || days[0]);
    d.push({
      title: '‘‘’’<b><font color="#1E90FF">📅 日更 · ' + curDay + '</font></b>',
      desc: '点击切换往期日期',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(cur, arr){
        showSelectOptions({
          title: '选择 ONE 日更日期（当前：' + cur + '）',
          options: arr,
          col: 2,
          js: $.toString(function(){ putMyVar('one_day', input); refreshPage(false); return 'hiker://empty'; })
        });
        return 'hiker://empty';
      }, curDay, days),
      extra: { lineVisible: false }
    });
    var data = callApi('article/day', { published_at: curDay });
    var info = (data && Array.isArray(data.info)) ? data.info : [];
    if(!info.length){
      d.push({ title: '当日暂无日更内容', desc: '点击上方日期切换前一天，或在「我的」刷新会话', col_type: 'long_text', url: 'hiker://empty' });
      return;
    }
    for(var i=0;i<info.length;i++){
      var it = info[i], img = bestImg(it);
      var title = clean(it.title || '');
      var desc = clean(it.description || '');
      var author = clean(it.author || '');
      d.push({
        title: '<b>' + title + '</b>' + (author ? ('<br><font color="#64748B">' + author + '</font>') : '') + (desc ? ('<br><font color="#475569">' + desc + '</font>') : ''),
        col_type: 'rich_text',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
      if(img){
        d.push({
          title: '',
          pic_url: img,
          img: img,
          col_type: 'pic_1_full',
          url: itemTarget(it),
          extra: { one_id: String(it.id), one_mid: Number(it.model_id || 0), one_img: img, pageTitle: title }
        });
      }
      d.push({ col_type: 'line_blank' });
    }
  }

  /* Tab 1: 发现 (图文/阅读/影视/电台/写真/漫画/原生专辑) */
  function renderDiscover(d, pg){
    var cats = [
      { id: 'pic',     name: '图集',   mid: 1 },
      { id: 'article', name: '图文',   mid: 4 },
      { id: 'read',    name: '阅读',   mid: 2 },
      { id: 'movie',   name: '影视',   mid: 3 },
      { id: 'radio',   name: '电台',   mid: 5 },
      { id: 'album',   name: '写真',   mid: 0 },
      { id: 'manga',   name: '漫画',   mid: 0 },
      { id: 'series',  name: '原生专辑', mid: 0 }
    ];
    var curCat = String(getMyVar('one_disc_cat', 'pic') || 'pic');
    var curSort = String(getMyVar('one_disc_sort', 'published_at') || 'published_at');
    if(pg === 1){
      for(var i=0;i<cats.length;i++){
        d.push(pill(cats[i].name, curCat === cats[i].id, $('#noLoading#').lazyRule(function(v){ putMyVar('one_disc_cat', v); refreshPage(false); return 'hiker://empty'; }, cats[i].id)));
      }
      d.push({ col_type: 'blank_block' });
      d.push(pill('🆕 最新发布', curSort === 'published_at', $('#noLoading#').lazyRule(function(){ putMyVar('one_disc_sort', 'published_at'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
      d.push(pill('🔥 热门点赞', curSort === 'like_number', $('#noLoading#').lazyRule(function(){ putMyVar('one_disc_sort', 'like_number'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    }

    if(curCat === 'series' || curCat === 'album' || curCat === 'manga'){
      var path = curCat === 'album' ? 'series/album/list' : (curCat === 'manga' ? 'series/manga/list' : 'series/list');
      var rows = callApi(path, { type: 0, page: pg, size: 24, sort: curSort }) || [];
      if(Array.isArray(rows) && rows.length){
        for(var si=0;si<rows.length;si++){
          var s = rows[si], simg = absImg(s.thumb || s.cover || '');
          d.push({
            title: clean(s.title || ('专辑 #' + s.id)),
            desc: [clean(s.author || ''), s.like_total ? ('赞 ' + s.like_total) : ''].filter(Boolean).join(' · '),
            pic_url: simg || localIcon('discover_active'),
            img: simg || localIcon('discover_active'),
            col_type: 'movie_3',
            url: pageUrl('oneSeries', false),
            extra: { one_sid: String(s.id), one_title: clean(s.title || ''), one_img: simg, pageTitle: clean(s.title || '专辑') }
          });
        }
      }else if(pg === 1){
        d.push({ title: '暂无更多内容', col_type: 'long_text', url: 'hiker://empty' });
      }
      return;
    }

    var active = cats[0];
    for(var c=0;c<cats.length;c++) if(cats[c].id === curCat){ active = cats[c]; break; }
    var months = recentMonths(36);
    var mIdx = Math.floor((pg - 1) / 2), pInM = ((pg - 1) % 2) + 1;
    var ym = months[Math.min(mIdx, months.length - 1)];
    var list = callApi('article/discovery', { model_id: active.mid, published_at: ym, page: pInM, size: 24, sort: curSort }) || [];
    if(Array.isArray(list) && list.length){
      for(var k=0;k<list.length;k++) d.push(mediaCard(list[k], (curCat === 'pic' ? 'movie_3' : 'movie_2')));
    }else if(pg === 1){
      d.push({ title: '暂无内容', desc: '可尝试下拉刷新或切换排序', col_type: 'long_text', url: 'hiker://empty' });
    }
  }

  /* Tab 2: 点播视频 (最新/热门/ONE直播/日本/国产/欧美 + 月份筛选) */
  function renderVod(d, pg){
    var modes = [
      ['🆕 最新', 'newest'],
      ['🔥 热门', 'hot'],
      ['📡 直播', 'live'],
      ['🇯🇵 日本', 'jp'],
      ['🇨🇳 国产', 'cn'],
      ['🇺🇸 欧美', 'us']
    ];
    var curMode = String(getMyVar('one_vod_mode', 'newest') || 'newest');
    var months = recentMonths(24);
    var curYm = String(getMyVar('one_vod_ym', months[0]) || months[0]);
    if(pg === 1){
      for(var i=0;i<modes.length;i++){
        d.push(pill(modes[i][0], curMode === modes[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('one_vod_mode', v); refreshPage(false); return 'hiker://empty'; }, modes[i][1]), 'scroll_button', '#FA7298'));
      }
      if(curMode !== 'live'){
        d.push({ col_type: 'blank_block' });
        for(var mi=0;mi<Math.min(10, months.length);mi++){
          var ym = months[mi];
          d.push(pill(ym.slice(0, 7), curYm === ym, $('#noLoading#').lazyRule(function(v){ putMyVar('one_vod_ym', v); refreshPage(false); return 'hiker://empty'; }, ym), 'scroll_button', '#FA7298'));
        }
      }
    }

    var out = [], seen = {};
    if(curMode === 'live'){
      var lrows = callApi('article/search', { keyword: 'ONE直播', model_id: 0, series_category: 0, page: pg, size: 24 }) || [];
      for(var li=0;li<lrows.length;li++){
        if(lrows[li] && lrows[li].id && !seen[lrows[li].id]){ seen[lrows[li].id] = true; out.push(lrows[li]); }
      }
    }else{
      var sort = curMode === 'hot' ? 'like_number' : 'published_at';
      var part = (curMode === 'jp' || curMode === 'cn' || curMode === 'us') ? curMode : '';
      var rows = callApi('article/discovery', { model_id: 6, published_at: curYm, page: pg, size: 24, sort: sort }) || [];
      for(var vi=0;vi<rows.length;vi++){
        var a = rows[vi];
        if(!a || !a.id || seen[a.id] || isPreviewOnly(a)) continue;
        if(part && classifyVideoPart(a) !== part) continue;
        seen[a.id] = true;
        out.push(a);
      }
    }
    if(out.length){
      for(var k=0;k<out.length;k++) d.push(mediaCard(out[k], 'pic_1_card'));
    }else if(pg === 1){
      d.push({ title: '该分区本月暂无符合条件的完整视频', desc: '可切换其他月份或分区查看', col_type: 'long_text', url: 'hiker://empty' });
    }
  }

  /* Tab 3: 我的 (本地收藏/浏览历史/接口维护) */
  function renderMine(d, pg){
    if(pg > 1) return;
    var ses = getSession();
    var favs = readList(KEY_FAV), hist = readList(KEY_HIS);
    var mTab = String(getMyVar('one_mine_tab', 'fav') || 'fav');

    d.push(sec('ONE一个 · 本地纯净版', VERSION + ' (Build ' + BUILD + ') · 当前节点：' + (ses.host || '自动优选')));
    d.push(pill('★ 收藏 (' + favs.length + ')', mTab === 'fav', $('#noLoading#').lazyRule(function(){ putMyVar('one_mine_tab', 'fav'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    d.push(pill('🕒 历史 (' + hist.length + ')', mTab === 'his', $('#noLoading#').lazyRule(function(){ putMyVar('one_mine_tab', 'his'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));

    var list = mTab === 'fav' ? favs : hist;
    if(list.length){
      for(var i=0;i<list.length;i++) d.push(mediaCard(list[i], 'movie_2'));
    }else{
      d.push({ title: mTab === 'fav' ? '还没有收藏内容' : '暂无浏览历史', col_type: 'long_text', url: 'hiker://empty' });
    }

    d.push(sec('维护与诊断', '零 GitHub 运行期依赖'));
    d.push({ title: '🔄 刷新接口会话与域名池', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('oneapp').clearLocal('ses'); refreshPage(false); return 'toast://已重置并重新握手'; }) });
    d.push({ title: '🧹 清空浏览历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('oneapp').clearLocal('his'); refreshPage(false); return 'toast://浏览历史已清空'; }) });
    d.push({ title: '本地程序安装 / 修复', desc: '目录：' + CORE_PATH, col_type: 'text_1', url: 'hiker://page/ruleRepoUpdate?rule=&simple=true' });
  }

  /* Rich-text helpers matching 一个APP.hk小程序 secondary page UI */
  function big(s){ return '<big>' + s + '</big>'; }
  function strong(s){ return '<b>' + s + '</b>'; }
  function gray(s){ return '<font color="#64748B">' + s + '</font>'; }
  function addrTag(url, txt){ return '<a href="' + url + '">' + txt + '</a>'; }
  function pushTuwen(d, a){
    var content = a && a.content;
    if(!content || typeof content !== 'string') return;
    var parts = content.replace(/(<figure[\s\S]*?<\/figure>)/gi, '@@$1@@').split('@@');
    var allImgs = [];
    for(var i=0;i<parts.length;i++){
      var seg = parts[i];
      if(!seg || !seg.trim()) continue;
      if(/<figure/i.test(seg)){
        var m = seg.match(/<img[^>]+(?:data-original|data-src|src)\s*=\s*["']([^"']+)["']/i);
        if(m && m[1]){
          var img = absImg(m[1]);
          if(img){
            allImgs.push(img);
            d.push({ title: '', pic_url: img, img: img, url: img, col_type: 'pic_1_full', extra: { lineVisible: false } });
          }
        }
      }else{
        var txt = seg.trim();
        if(txt) d.push({ title: txt, url: 'hiker://empty', col_type: 'rich_text', extra: { lineVisible: false } });
      }
    }
    return allImgs;
  }
  function pushTags(d, a){
    var tags = (a && Array.isArray(a.tags)) ? a.tags : [];
    if(!tags.length) return;
    for(var i=0;i<tags.length;i++){
      var t = tags[i];
      var nm = clean(typeof t === 'string' ? t : (t && (t.name || t.title) || ''));
      if(!nm) continue;
      d.push({
        title: '#' + nm,
        col_type: 'flex_button',
        url: pageUrl('oneSearch', true) + '&kw=' + encodeURIComponent(nm),
        extra: { kw: nm, pageTitle: '搜索 · ' + nm, lineVisible: false }
      });
    }
  }
  function pushPreviewStills(d, a){
    var pics = (a && Array.isArray(a.multiple_pic)) ? a.multiple_pic : [];
    if(!pics.length) return;
    var resolved = pics.map(function(p){ return absImg(p); }).filter(Boolean);
    if(!resolved.length) return;
    var gal = 'pics://' + resolved.join('&&');
    for(var i=0;i<resolved.length;i++){
      d.push({ title: '', pic_url: resolved[i], img: resolved[i], url: gal, col_type: 'card_pic_3', extra: { lineVisible: false } });
    }
  }
  function pushSeriesBlock(d, a, cover){
    var sid = a && a.series_id ? String(a.series_id) : '';
    if(!sid || sid === '0') return;
    var sd = getSeriesChapters(sid);
    var chs = (sd && Array.isArray(sd.chapters)) ? sd.chapters : [];
    if(!chs.length) return;
    var curId = String(a.id || '');
    var idx = -1;
    for(var i=0;i<chs.length;i++) if(String(chs[i].article_id || chs[i].id || '') === curId){ idx = i; break; }
    var sCover = absImg((sd && sd.thumb) || '') || cover;
    d.push({
      title: '📚 ' + clean((sd && sd.title) || '合集') + ' · 共 ' + chs.length + ' 集',
      desc: clean((sd && sd.author) || 'ONE 专辑') + (idx >= 0 ? ('｜当前第 ' + (idx + 1) + ' 集') : ''),
      pic_url: sCover || localIcon('discover_active'),
      img: sCover || localIcon('discover_active'),
      url: pageUrl('oneSeries', false),
      col_type: 'movie_1_left_pic',
      extra: { one_sid: sid, one_title: clean((sd && sd.title) || '专辑'), one_img: sCover, pageTitle: clean((sd && sd.title) || '专辑') }
    });
    if(idx > 0){
      var prev = chs[idx - 1], pid = String(prev.article_id || prev.id || '');
      if(pid) d.push({ title: '◀ 上一集', col_type: 'text_2', url: isVideoItem(prev) ? pageUrl('oneVideo', true) : pageUrl('oneArticle', true), extra: { one_id: pid, one_mid: Number(prev.model_id || 0), one_img: sCover, pageTitle: clean(prev.title || '') } });
    }
    if(idx >= 0 && idx < chs.length - 1){
      var next = chs[idx + 1], nid = String(next.article_id || next.id || '');
      if(nid) d.push({ title: '下一集 ▶', col_type: 'text_2', url: isVideoItem(next) ? pageUrl('oneVideo', true) : pageUrl('oneArticle', true), extra: { one_id: nid, one_mid: Number(next.model_id || 0), one_img: sCover, pageTitle: clean(next.title || '') } });
    }
  }
  function pushComments(d, id, pg, defaultSort){
    var sortKey = 'one_cmt_sort_' + id;
    var curSort = String(getMyVar(sortKey, defaultSort || 'likes') || (defaultSort || 'likes'));
    if(pg === 1){
      var sortText = curSort === 'likes' ? '当前排序：按热度 ⇅' : '当前排序：按时间 ⇅';
      var toggleSort = $('#noLoading#').lazyRule(function(k, cur){
        putMyVar(k, cur === 'likes' ? 'created_at' : 'likes');
        refreshPage(false);
        return 'toast://' + (cur === 'likes' ? '已切换按时间排序' : '已切换按热度排序');
      }, sortKey, curSort);
      d.push({
        title: big(strong('评论列表')) + '&nbsp;&nbsp;&nbsp;&nbsp;' + addrTag(toggleSort, sortText),
        col_type: 'rich_text',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    }
    var cmts = callApi('comment/list', { article_id: id, page: pg, size: 20, sorting: curSort }) || [];
    var rows = Array.isArray(cmts) ? cmts : (cmts.list || cmts.data || []);
    if(Array.isArray(rows) && rows.length){
      for(var ri=0;ri<rows.length;ri++){
        var row = rows[ri];
        if(!row || !row.author) continue;
        var av = row.avatar ? absImg(row.avatar) : localIcon('avatar');
        var replies = Array.isArray(row.replies) ? row.replies : [];
        d.push({ title: clean(row.author), desc: String(row.created_at || ''), pic_url: av, img: av, col_type: 'avatar', url: 'hiker://empty' });
        var cText = clean(row.text || '');
        d.push({
          title: gray(cText + (replies.length ? ('&nbsp;&nbsp;&nbsp;' + addrTag(pageUrl('oneReplies', false), '查看全部(' + replies.length + ')')) : '')),
          col_type: 'rich_text',
          url: 'hiker://empty',
          extra: { r_author: clean(row.author), r_time: String(row.created_at || ''), r_text: cText, r_avatar: av, r_items: replies, pageTitle: clean(row.author) + ' 的回复', lineVisible: false }
        });
      }
    }else if(pg === 1){
      d.push({ title: gray('暂无评论'), col_type: 'rich_text', url: 'hiker://empty', extra: { lineVisible: false } });
    }
  }

  /* Unified Play Controls (0ms direct play + Hiker PlayModel multi-line + quick node pills + web player + on-demand probe) */
  function sampleProbePath(a){
    if(!a || typeof a !== 'object') return '';
    var cands = [a.video_download, a.audio_download, a.video_file, a.audio_file, a.preview_video];
    for(var i=0;i<cands.length;i++){
      var s = String(cands[i] || '').trim();
      if(s && s.toLowerCase().indexOf('/encry/') < 0 && !/^https?:\/\//i.test(s)) return s;
    }
    return '';
  }
  function pushPlayControls(d, a, title, cover){
    var lines = videoLines(a);
    var audio = isAudioItem(a);
    var hasPreview = !!(a && a.preview_video && String(a.preview_video).toLowerCase().indexOf('/encry/') < 0);
    var previewUrl = hasPreview ? directPlayUrl(absVideo(a.preview_video, 'video'), false) : '';
    if(previewUrl && lines.length && previewUrl.split('#')[0] === lines[0].url) previewUrl = '';

    if(lines.length){
      var hasMulti = lines.length > 1;
      d.push({
        title: audio ? '‘‘’’<b><font color="#FA7298">🎧 立即播放音频</font></b>' : '‘‘’’<b><font color="#FA7298">▶ 立即播放（直连）</font></b>',
        col_type: hasMulti ? 'text_2' : 'text_center_1',
        url: directPlayUrl(lines[0].url, audio || lines[0].kind === 'audio'),
        extra: { lineVisible: false }
      });
      if(hasMulti){
        d.push({
          title: '‘‘’’<b><font color="#1E90FF">🎞️ 多线连播（内置切线）</font></b>',
          col_type: 'text_2',
          url: $('#noLoading#').lazyRule(function(ls, isAud){ return $.require('oneapp').buildMultiLinePlay(ls, isAud); }, lines, audio),
          extra: { lineVisible: false }
        });
        var quickCount = Math.min(6, lines.length);
        for(var i=0;i<quickCount;i++){
          d.push({
            title: lines[i].name,
            col_type: 'scroll_button',
            url: directPlayUrl(lines[i].url, audio || lines[i].kind === 'audio'),
            extra: { lineVisible: false }
          });
        }
      }
      var probePath = sampleProbePath(a);
      var auxCol = (previewUrl && probePath) ? 'text_3' : ((previewUrl || probePath) ? 'text_2' : 'text_center_1');
      d.push({
        title: '🌐 网页播放器（自动切线）',
        col_type: auxCol,
        url: $().lazyRule(function(ls, t, cov, isAud){ return $.require('oneapp').openWebPlayer(ls, t, cov, isAud); }, lines, title, cover, audio),
        extra: { lineVisible: false }
      });
      if(previewUrl){
        d.push({
          title: '🎬 片花预览',
          col_type: auxCol,
          url: previewUrl,
          extra: { lineVisible: false }
        });
      }
      if(probePath){
        d.push({
          title: '⚡ 测速优选节点',
          col_type: auxCol,
          url: $().lazyRule(function(p){ return $.require('oneapp').probeFastestVodHost(p); }, probePath),
          extra: { lineVisible: false }
        });
      }
      return true;
    }

    if(previewUrl){
      d.push({
        title: '🎬 片花预览',
        col_type: 'text_center_1',
        url: previewUrl,
        extra: { lineVisible: false }
      });
      return true;
    }
    return false;
  }

  /* Video Detail Page (faithful to 一个APP erji1 UI + book-source zero-blocking playback!) */
  function videoDetail(){
    var d = [], pg = curPage();
    var id = String((typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS.one_id) || '');
    var hintImg = String((typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS.one_img) || '');
    var tabKey = 'one_vtab_' + id;
    var subTab = String(getMyVar(tabKey, 'info') || 'info');

    if(pg === 1){
      var a = getArticleDetail(id);
      if(!a){ setResult([{ title: '详情加载失败', desc: '请下拉刷新或在「我的」刷新接口会话', col_type: 'long_text', url: 'hiker://empty' }]); return; }
      var title = clean(a.title || a.video_name || ('ONE #' + id));
      var cover = bestImg(a, hintImg);
      var vPaths = pickVideoPaths(a);
      var aPaths = pickAudioPaths(a);
      var hasPlay = !!(vPaths.length || aPaths.length || a.preview_video);
      var hasFigures = typeof a.content === 'string' && a.content.indexOf('<figure') >= 0;
      var setBottom = !hasPlay || hasFigures;
      setPageTitle(title);
      addHistory({ id: id, model_id: a.model_id || 6, title: title, img: cover, author: clean(a.author || '') });

      // Top full-bleed card_pic_1 cover (exact 一个APP erji1 signature style!)
      if(cover){
        d.push({ desc: '0', pic_url: cover, img: cover, url: cover, col_type: 'card_pic_1' });
      }

      // 影片介绍 / 用户评价 / 收藏 tabs
      var fav = isFav(id);
      d.push(pill('影片介绍', subTab === 'info', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'info'); refreshPage(false); return 'hiker://empty'; }, tabKey), 'text_3', '#FA7298'));
      d.push(pill('用户评价', subTab === 'cmt', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'cmt'); refreshPage(false); return 'hiker://empty'; }, tabKey), 'text_3', '#FA7298'));
      d.push({
        title: fav ? '★ 已收藏' : '☆ 收藏',
        col_type: 'text_3',
        url: $('#noLoading#').lazyRule(function(obj){ var on = $.require('oneapp').toggleFav(obj); refreshPage(false); return 'toast://' + (on ? '已收藏' : '已取消收藏'); }, { id: id, model_id: a.model_id || 6, title: title, img: cover, author: clean(a.author || '') }),
        extra: { lineVisible: false }
      });

      if(subTab === 'info'){
        if(!pushPlayControls(d, a, title, cover)){
          d.push({ title: gray('这条没有正片源（图文/图集类）'), url: 'hiker://empty', col_type: 'text_center_1', extra: { lineVisible: false } });
        }

        if(hasPlay && !setBottom) pushSeriesBlock(d, a, cover);

        var metaLine1 = '番号：' + gray(clean(a.number || '-')) + '&nbsp;&nbsp;&nbsp;演员：' + gray(clean(a.actor || a.author || '-'));
        var metaLine2 = [a.published_at ? String(a.published_at).split(' ')[0] : '', a.length || '', a.size || '', a.quality || ''].filter(Boolean).map(gray).join('&nbsp;&nbsp;&nbsp;');
        d.push({
          title: big(strong(title)) + '<br><br>' + metaLine1 + (metaLine2 ? ('<br>' + metaLine2) : ''),
          url: 'hiker://empty',
          col_type: 'rich_text',
          extra: { lineVisible: false }
        });

        pushTuwen(d, a);
        pushTags(d, a);
        pushPreviewStills(d, a);
        if(setBottom) pushSeriesBlock(d, a, cover);
        setResult(d);
        return;
      }
    }

    if(subTab === 'cmt'){
      pushComments(d, id, pg, 'likes');
    }
    setResult(d);
  }

  /* Replies Subpage (faithful to 一个APP pinlun UI) */
  function repliesDetail(){
    var d = [];
    var p = (typeof MY_PARAMS === 'object' && MY_PARAMS) || {};
    var av = p.r_avatar || localIcon('avatar');
    d.push({ title: p.r_author || '评论', desc: p.r_time || '', pic_url: av, img: av, col_type: 'avatar', url: 'hiker://empty' });
    d.push({ title: gray(p.r_text || ''), col_type: 'rich_text', url: 'hiker://empty', extra: { lineVisible: false } });
    var items = Array.isArray(p.r_items) ? p.r_items : [];
    d.push({ title: big(strong('相关回复共 ' + items.length + ' 条')), col_type: 'rich_text', url: 'hiker://empty', extra: { lineVisible: false } });
    for(var i=items.length-1;i>=0;i--){
      var r = items[i];
      var rav = r.avatar ? absImg(r.avatar) : localIcon('avatar');
      d.push({ title: clean(r.author || ''), desc: String(r.created_at || ''), pic_url: rav, img: rav, col_type: 'avatar', url: 'hiker://empty' });
      d.push({
        title: (r.tag_author ? addrTag('hiker://empty', '@' + clean(r.tag_author) + '&nbsp;&nbsp;') : '') + gray(clean(r.text || '')),
        col_type: 'rich_text',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    }
    setResult(d);
  }

  /* Article / Gallery / Comic Detail Page (faithful to 一个APP erji UI + inline comments!) */
  function articleDetail(){
    var d = [], pg = curPage();
    var id = String((typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS.one_id) || '');
    var hintImg = String((typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS.one_img) || '');
    if(pg === 1){
      var a = getArticleDetail(id);
      if(!a){ setResult([{ title: '内容加载失败', col_type: 'long_text', url: 'hiker://empty' }]); return; }
      var mid = Number(a.model_id || 0);
      var title = clean(a.title || ('ONE #' + id));
      var cover = bestImg(a, hintImg);
      var vPaths = pickVideoPaths(a);
      var aPaths = pickAudioPaths(a);
      var hasPlay = !!(vPaths.length || aPaths.length || a.preview_video);
      var hasFigures = typeof a.content === 'string' && a.content.indexOf('<figure') >= 0;
      var setBottom = !hasPlay || hasFigures;
      setPageTitle(title);
      addHistory({ id: id, model_id: mid || 1, title: title, img: cover, author: clean(a.author || '') });

      if(!hasPlay){
        d.push({
          title: big(strong(title)) + (a.author ? ('<br>' + gray(clean(a.author))) : ''),
          url: 'hiker://empty',
          col_type: 'rich_text',
          extra: { lineVisible: false }
        });
      }
      if(mid !== 2 && cover){
        d.push({ title: '', pic_url: cover, img: cover, url: cover, col_type: 'pic_1_full', extra: { lineVisible: false } });
      }
      if(hasPlay){
        pushPlayControls(d, a, title, cover);
        d.push({
          title: big(strong(title)) + (a.author ? ('<br>' + gray(clean(a.author))) : '') + (a.description ? ('<br>' + gray(clean(a.description))) : ''),
          url: 'hiker://empty',
          col_type: 'rich_text',
          extra: { lineVisible: false }
        });
        if(!setBottom) pushSeriesBlock(d, a, cover);
      }

      var fav = isFav(id);
      var imgs = extractImages(a);
      var gal = imgs.length ? ('pics://' + imgs.join('&&')) : 'hiker://empty';
      d.push({
        title: fav ? '★ 已收藏' : '☆ 收藏',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(function(obj){ var on = $.require('oneapp').toggleFav(obj); refreshPage(false); return 'toast://' + (on ? '已收藏' : '已取消收藏'); }, { id: id, model_id: mid || 1, title: title, img: cover, author: clean(a.author || '') })
      });
      d.push({ title: imgs.length ? ('▶ 全屏看图 (' + imgs.length + '张)') : '📖 图文详情', col_type: 'text_2', url: gal });

      var renderedImgs = pushTuwen(d, a) || [];
      if(!renderedImgs.length && imgs.length){
        for(var ii=0;ii<imgs.length;ii++){
          d.push({ title: '', pic_url: imgs[ii], img: imgs[ii], url: gal, col_type: 'pic_1_full', extra: { lineVisible: false } });
        }
      }
      pushTags(d, a);
      pushPreviewStills(d, a);
      if(setBottom) pushSeriesBlock(d, a, cover);
    }
    pushComments(d, id, pg, 'created_at');
    setResult(d);
  }

  /* Native Series / Album Chapters Page */
  function seriesDetail(){
    var d = [];
    var sid = String((typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS.one_sid) || '');
    var hintTitle = String((typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS.one_title) || '专辑目录');
    var hintImg = String((typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS.one_img) || '');
    var sd = getSeriesChapters(sid);
    var title = clean((sd && sd.title) || hintTitle);
    var cover = absImg((sd && sd.thumb) || '') || hintImg;
    setPageTitle(title);
    var chs = (sd && Array.isArray(sd.chapters)) ? sd.chapters : [];

    d.push({
      title: title,
      desc: [clean((sd && sd.author) || 'ONE 专辑'), '共 ' + chs.length + ' 话'].filter(Boolean).join(' · '),
      pic_url: cover || localIcon('discover_active'),
      img: cover || localIcon('discover_active'),
      url: cover || 'hiker://empty',
      col_type: 'movie_1_vertical_pic_blur',
      extra: { gradient: true, lineVisible: false }
    });
    if(chs.length){
      d.push(sec('专辑章节目录', '共 ' + chs.length + ' 话 · 点击直接阅读/播放'));
      for(var i=0;i<chs.length;i++){
        var ep = chs[i], eid = String(ep.article_id || ep.id || '');
        if(!eid) continue;
        var epTitle = clean(ep.title || ep.video_name || ('第 ' + (ep.chapter || (i + 1)) + ' 话'));
        d.push({
          title: epTitle,
          desc: ep.published_at ? String(ep.published_at).slice(0, 10) : '',
          col_type: 'text_1',
          url: isVideoItem(ep) ? pageUrl('oneVideo', true) : pageUrl('oneArticle', false),
          extra: { one_id: eid, one_mid: Number(ep.model_id || 0), one_img: bestImg(ep, cover), pageTitle: epTitle }
        });
      }
    }else{
      d.push({ title: '暂无章节内容', col_type: 'long_text', url: 'hiker://empty' });
    }
    setResult(d);
  }

  /* Full Search Page */
  function search(){
    var d = [], pg = curPage();
    var q = clean((typeof MY_KEYWORD !== 'undefined' && MY_KEYWORD) || (typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS.kw) || getMyVar('one_sea_kw', ''));
    if(q) putMyVar('one_sea_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : 'ONE一个 · 搜索');
    if(pg === 1) d.push(searchBox(false));
    if(!q){
      if(pg === 1){
        var hs = readList(KEY_SEA);
        if(hs.length){
          d.push({ title: '‘‘’’<b><font color="#1E90FF">▍</font> 最近搜索</b>', desc: '点击清空', col_type: 'text_1', url: $('#noLoading#').lazyRule(function(){ $.require('oneapp').clearLocal('sea'); refreshPage(false); return 'toast://已清空'; }), extra: { lineVisible: false } });
          for(var i=0;i<hs.length;i++) d.push(pill(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('one_sea_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
        }
        var hots = ['写真', 'ONE直播', '短剧', '漫画', '无码', '国产', '日本', '欧美'];
        d.push(sec('热门搜索', '点击直达'));
        for(var hi=0;hi<hots.length;hi++) d.push(pill(hots[hi], false, $('#noLoading#').lazyRule(function(w){ putMyVar('one_sea_kw', w); refreshPage(false); return 'hiker://empty'; }, hots[hi]), 'flex_button'));
      }
      setResult(d); return;
    }
    if(pg === 1) saveSearch(q);
    var rows = callApi('article/search', { keyword: q, model_id: 0, series_category: 0, page: pg, size: 24 }) || [];
    if(pg === 1) d.push(sec('搜索结果 · ' + q, '本页 ' + rows.length + ' 项 · 下拉翻页'));
    for(var k=0;k<rows.length;k++) d.push(mediaCard(rows[k], 'movie_2'));
    if(!rows.length && pg === 1) d.push({ title: '未找到相关内容', desc: '试试更短的关键词', col_type: 'long_text', url: 'hiker://empty' });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    aesEncrypt: aesEncrypt,
    aesDecrypt: aesDecrypt,
    absImg: absImg,
    bestImg: bestImg,
    absVideo: absVideo,
    directPlayUrl: directPlayUrl,
    videoLines: videoLines,
    resolveDirectPlay: resolveDirectPlay,
    buildMultiLinePlay: buildMultiLinePlay,
    probeFastestVodHost: probeFastestVodHost,
    openWebPlayer: openWebPlayer,
    isVideoItem: isVideoItem,
    isAudioItem: isAudioItem,
    getArticleDetail: getArticleDetail,
    classifyVideoPart: classifyVideoPart,
    extractImages: extractImages,
    home: home,
    videoDetail: videoDetail,
    articleDetail: articleDetail,
    seriesDetail: seriesDetail,
    repliesDetail: repliesDetail,
    search: search,
    toggleFav: toggleFav,
    saveSearch: saveSearch,
    clearLocal: clearLocal
  };
})();
return OneAppV1;

})()
