/* 91porna · 1.0.0-test.3 · 海阔视界 ES5 */
(function(){
  var BUILD=2027010103,ns='porna91.',empty='hiker://empty',fallback='https://91porna.com';
  var base=fallback;
  function origin(raw){
    var v=String(raw||'').trim();
    if(!/^https?:\/\//i.test(v))v='https://'+v;
    var m=/^(https?):\/\/([^\/:?#\s@]+)(?::(\d{1,5}))?(?:[/?#].*)?$/i.exec(v);
    if(!m||m[3]&&(+m[3]<1||+m[3]>65535))return '';
    var host=m[2].toLowerCase();
    if(/[^\x00-\x7f]/.test(host)){
      try{host=String(Packages.java.net.IDN.toASCII(host)).toLowerCase();}catch(e){return '';}
    }
    if(host.length>253||!/^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,63}|xn--[a-z0-9-]+)$/.test(host))return '';
    return m[1].toLowerCase()+'://'+host+(m[3]?':'+Number(m[3]):'');
  }
  function current(){return origin(getItem(ns+'domain',''))||fallback;}
  function setDomain(raw){
    var v=origin(raw);
    if(!v)return 'toast://请输入有效域名或网址，端口范围为 1–65535';
    setItem(ns+'domain',v===fallback?'':v);
    base=v;putMyVar(ns+'editor','0');refreshPage(true);
    return 'toast://'+(v===fallback?'已恢复默认网址':'已切换到 '+v);
  }
  function address(d){
    var edit=getMyVar(ns+'editor','0')==='1';
    chip(d,edit?'收起设置':'更换网址',lazy('editor'),edit);
    chip(d,'打开原站',base+'/');
    br(d);
    if(edit){
      row(d,'粘贴91porna新网址，自动保留协议、域名和端口',empty,'long_text');
      d.push({title:'保存',desc:'输入91porna网址',col_type:'input',extra:{defaultValue:base,titleVisible:true},
        url:$.toString(function(){return $.require('ruleRepoCore').setDomain(typeof input==='undefined'?'':input);})});
      row(d,'恢复默认网址',lazy('reset'),'text_center_1');
    }
    return edit;
  }
  var icons={"logo":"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","shelf":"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","clock":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAALqklEQVR4nO2d+VcUVxbH6y/ih1lNz5KZLB017juCKyCyqoAxBtBxehbjzIkzSZyTDCgaR4gxcWsVcUFwwQUQRDANBonBuIwSLZcsevrcObdOvTuvX1U1vbxX3TPWPef7G6ft8/mW1e/dd++72h8qrmpMgfIB0u/L+g2tWxEi/W7556S1y66Q1pT2kapLeklVxZdJlUU9ht4qvERaXdBNenNpF2lV/kXSG0s6SSvzOkgVue2GynMukMoWnyetWHSOtHzhWdKyBW2k0vlnSCXzThsqzj5FKso6SSqc20oqyGwhLZ1zgpQ/u5m0ZNZxQ3kzj5FyZxwl5Uw/YsiDn0L4ZIAHPzXwF09r0mTC91eX9Aaqii8Hq4ovh6qKL+uVRT3hyqIeeKvwEml1QTfpzaVdpFX5F0lvLOkkrczrIFXkthsqz7lAKlt8nrRi0TnS8oVnScsWtJFK558hlcw7bag4+xSpKOskqXBuKypcOLdVL8hsCRVktgQLMlsCS+ec8MuAH2FAgvB91SW9NdUlvXp1SS9UFV8mIfj/A/iGCjJbSEvnnGDS82c31+TPbvYlCp8MSAC+b01pXxChMz1n8CF/djNpyazjwSWzjvvihb9o6mEtEfgb15T2gQef4BvKm3kMtTEe+GRAjPAz1pT2dXjwHeEbyp1xtCN3xtGMWOAbBsQI37+mtE/34I8Kn0nPmX7EPxr8hVMatVjhhz34McOHnOlHUGE0IRp8MmCU14735McP39DiaU364mlNGU7wDQNG+cH13vmJw2fqcIK/YPIhzVvtqIUPi6YeRm20g08GOKzzPfhy4BtaOKXRJ8KfP+mg5rTD9TZZcuGjgiL8CAOE9IIHXy58QwsmH/Lx8MkAIbFW48FXAh9Vw8OfN/GAZpfVfB4Ta27Ah/mTDuo8/AgDuJSyB18NfCY/g08GcIcpAQ++Uvgwb+KBAIOfPSGoiSdZQQ++UvioIIMfYYB5hBjy4CuFjwox+GQAd4are/CVwofsCUGdwc96fb8mHqCn/RluYGUnvP92L2z9Rwjqa69Cfe0A1G0KwXvre2BdeXu6w0eFGfwIA8zqhbSD/7dADzTtG4bBfh2ePQvDaIF/80XoATTuuQ5/XXsx3eAbYvDJAK50JC3gry68AMFd1+HOrW9HBT5a3L75BPY2DEJZzql0gU8GzB2/TxPrdlIKvzz3HDTtH47pSY83nj0Nw8HdQ1CUdSLV8IHBJwO4oqmUwf/ogwG4P/KDdPBifHPve6j9e28q4QODbxggVKylBP6ZE7djgvdQfwq93SPQ3HgDdtdfg4bNA1C/eQB27xiE44eGobdrBB4+iM3E1qM3UgWfDMgct1cTywVdhb92RScM9j+MCurune+MH9S3q7piXmr+aXU7HPhsCP59O/pvyNXP78PK/JNuwwcGnwzgajVdg//HVV1Rf2SHv3xsLDWTXefXvtsHXw09cvx3bn39BCpLTrsJHxh8wwChUNa1Jz8a/L0NQ9I3WZ9uvxrFhMdQkdfqFnwyYM7YPZpYpezKO9/ptXPj+mPYUN2lbIcbWHUevhqy/7cHrtx3Cz4w+GQAVyKesh/cvu5voDy3LWb4YsS6ySrKaoaezru236GladgN+MDgz35ttybW5ytfajrBjze342RArJssJxM+fOeSavjA4EcYYDZGKN1k2a3z8bUTz5PPXjt2BsSzwy2Ye8z2dTRy7zvIm9mkEj4w+GQA15miLL2AO1y7SPSdL0Yi6YV1FWdtv9P+T75QCZ8MmOX/TBPbgpTlduzSC8msduwMSCS9sHNbyPJZmLYozDqqCj4w+BEGmP1YSrKamFgTA9f5yax2xEgmt3P9mvVVtGt7vyr4wOCTAVxDnJKUst2aP9lNlpMBiaQXPnin2/J5t248VgWfDJj56qea2I2oJJ8vBqYXkl3n2xmQTG7nzq0nls8MrGpTAR8Y/AgDzDZQ6SdZeJgiBuZ2kt1kiZFsYm3vx9ad8r6dV1XABwafDOD6cKUfI+JJlhjxJNacdrhOBiSaWFtbdtrymf19IyrgkwEzXtmliU3Q0s9wxdUPppRlpBfsDEg2q6nfj9yn4GpIAXxg8CMMMDvQpR+gi4H5fBm5HTFkpJS7O+5YPrciv1k2fGDwyQCu/V9q6QhWL4iBhykyEmtOBiSTUj6875rlc9dXnZUNnwyY/vInmnj3gtS6HVxqioEnWTJKR5IJpx1uw5Yrlr/d9JdO2fCBwScDuIsvpBZNYd2OGHiMKKNuJ5lw2uFu2WRdMte+2y0bPjD4hgHCrSNSK9awaEoMPMOVUTQlwwBxk2VnQA1ngCT4ZMC0l3Zq4pUvUssFsWJNDDxAl1WxlowBdjvceptX0PsbOmXDBwafDODu25Faq4nlgmJg9UIalgsaatw7aPm+f65skw0fGHzDAOGyI6mFslirKQaWjqQjfPyh7W63LkPL8o7Jhk8GTP3tx5p405T0KmXLRuzBD2kJH6Xf/z7iu+JGTAF8YPDJAO6aL+kl4lgoKwbW7aQb/KplrZbvGeq9pwI+MPhTftOgiXesSa/Px8SbGFg0lU7wUbvr+y3fc09Dvwr4wOBHGGBebie9OQJLxMXAirV0go+rnNs3H1u+59rykyrgA4NPBnC3CyrpTMEScTGwYi1d4G/aYM1Z3Rx+pAo+GTD5xXpNvNpRSVsQ1ueLgeWC6QAf9eWg9Xeqoa5PFXxg8CMMMO/UVNKThc0RuKIQA8sFUw1/x2ZrwvDp0zDkzDigCj4w+GQAd6mpsoY4bI6wCywXTBX8ylJrgRcYCcOQSvhkwKRf79DEG2WVdSNiZwo2R1hfRQ+NckG34S+adsD21TNy91vInrhPJXxg8CMMMK/yVdoKip0pdoFlgi7X50NXu32N6nvr21XDBwafDODuUlbeh4udKU4mYLmgG0++E/xjB4fcgE8GTPzVvzTxImtXmqCxM8Uu8HWE5YIq3/l2rx0wd70uwQcGP8IA8xZxVzrQsS0IO1OcAssF3VjtsPh6+BEUZDW6BR8YfDKAu8LdtfZ/bAvCzhSnwHJBrFiTsclyeuoZ/OU5R9yETwZM+OV2Tbw/39W7F7AtCDtTogVWrGHRFNbtxJNYw9yOXXqBD3ztuPzkkwEInwzghhek5OIL7EyJJbBuB0tHsHoBD9DxCBGFJ1l4mIL5fDGl7BQu/uCK8IHBNwwQJkek7NYR7EzB5gjVget8l5aaTvDJgNd/8ZEmju1I6ZUv2JmCzRF2aYtkA9MLuMN1YZM1Gnxg8MkAbmZKWty3g80RWJ+PJeLJBmY1MbGmOLcTD3xg8A0DhIE1KYcvrnawRByrlLFQNpb/Gfg3+OOKhykK8/nJwCcDxvu2aeK0oHA6wbdb7WCtJpYLYsUaFk1h3Q6WjmD1gqIDdNnwwww+GcCNatLTGb6CKmW34aN0Bn/cC1s1cU5WyIOvFD6M920LMfgRBpgDyoIefKXwUUEGnwzgJsQFPPhK4cO4F7YGGPyxY+o0cTyf34OvFD7Kz+BHGMDNRtQ9+Mrg6zx8MkAYTFnjwVcCH1XDw3/t51s0u6mgPg++Evgwdkydj4cfYYAwFTTowZcOPyjCJwNsRrL6PPhS4dPTz8P3/2yzFm0e7kYPvjT4G+3gRxjgMA+3w4OfNPwOJ/hkQJRhxBnmYEoPfmLw9bFj6jKc4L/601otlknQfnMwpQc/PvjhsWPq/NHgkwExTIL2m4MpPfixP/mjwjcMiGMMd4Y5mNKDP/o7P+prh+mVn9Rocc9ANwdTevDjXO3YwScD4pmBbk4F9ZmzET34/91k2a7zo8E3DEgAPj+S1WeO59OfQ/i6mduxpBdihf/yj/+pJQNfEwZT+s0hZUFzVJNuDqz5X4cfNo8RQ+ZhSkBMKScKnwyQAF/jx/Pxc7L4gTX85Aj+Cnf+LmX+UlP+dkH+mi/+vh3+4gu+A51vBeV7svjmCL5KmS8X5Ot2+AN0/iRLBvyXfvSh5sFPIfwIAzz47sNH/QfJgoFGz8zbtgAAAABJRU5ErkJggg==","grid":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAMsElEQVR4nO2deWwU9xXHJ73v0uYgHOEKAcJhDtst3VaqVKWu1EYVqtpKFVVbhQCBQCGQJi04EDAYGwO2wQSMwTbEoTEp5wImddNAUUsFhkKAeG3qtGk5aoOPsb3ec/ZVb3d/85udY70z+/vtOmKe9P0Hidn15zse/+b93vs9AfZ/U5D1hoOq5hsRvT6Tat/XqfZ+jao6m6oqi6oyk2rPjIh2T6eqmEa1aypVeQbVzilUOyZTvTYpou0TqcqepNo2gWrreKrScVQlT8gKFY8NS9ryuKzg5jGyAptGy/IXjZLl2zhSlrdwhCxPwWNh9W0YLsudP0xW7/qhYdnw0wifGmDDTwv8nnVDBJbwc6AqKw8qM51QmemCykwR9syQYM8MgN3TqSqmUe2aSlWeQbVzCtWOyVSvTYpo+0Sqsieptk2g2jqeqnQcVckTskLFY8OStjwuK7h5jKzAptEoKbBptOgvGuXyF41y+otG5fk2jsxhAT/WAGvwHVCVVQFVWSJUZQFUZlIh+I8+/LD8RaNk+TaOJBK9hSMqvIUjHFbhUwPMw3dAdbYzDJ3o/oIP3sIRsjwFjzk9BY85zMLvzntUsAK/GKqzwYYvww+rb8NwVLEZ+NSAxOBnQHV2gw3fEH5Y7vxhDe78YRmJwI8YkBj8HKjOFm34/cInEnvXD83pD764drCQKHzJhp8wfOhdPxQloQnx4FMD4j927DvfPPywetYNEXvWDckwgh8xIP4fXPuZbx0+UYMR/K41jwj2aocvfOjOexRVrAefGqC/zrfhs4Eflrh2sEMNv/PVhwWjN1z7JYstfJRTDT/WgNj0gg2fLfywutY84lDCpwbEJtYqbPhc4KMqlPA7Vj8k6GU178fEWirgQ+erD4tK+LEG0JSyDZ8PfKIcAp8aQDdT8mz4XOFDx+qH8gj89lUPCuqdLOeAhl82BaDmaYDDcyBUtxxC9SsiqlsG0qFnQNr3fQiWThzI8FFOAj/WgMgWomtAwS/PBjj1IsC1twDab0CiEbrXDNLVWgieeAEC26YNJPgoF4FPDaB7uOKAgH9iEUBLfcLA+wvpxtsQODJ/IMCH9lUPigT+vVe+Kqg30NO7h/tOrqk73Wzgb0bg1MvphI+SCPxYAyLVC+mBf3QuQOtVbuDVId15D3wHfpEO+GER+NQAWjqSevhXahIn19ECoeY6CF0oh9CZfJDqc0GqXwnS6fUgnS+HUNNJCLW3JHy5wMWqdMCXDbib+xVBXbeTOvj7fwjQeq1/SggcVzzlMxNfam7PgsDxpSC5TvR7eenOFfDsfiqV8IHApwbQoqnUwD82F8DXY0zF2wVwriQMPdl1vq8sEwJnN0PI02X4cSFfD3jf/Hmq4AOBHzEgtmKNP/yTi+Pfkg27ALZPZf6S5d0yAQJ/3xH3o71/eDYV8GUD2lYOEtTlgvzvfKPAx1HtT7m/4Xr3zQr/ETYKz+9n84YPBD41gNZq8n3mGz123j+U2vTChuEQeO+A7lcJeXvAves7POEDgR8xILZQlt9qx+gPLj5y0pTb8Z/brvuVgrcv84QvG9C64suCuko5tUvNNMInf2yNTPCd38MLPhD41ABaIs7nJWsgPHbirPMDV2p1v6J7/894wAcC/3+/+5Kgrs9nn17Qe8PFx1GC8EONRyFQPIF7VjN4+4ruo4gDfCDwYw2INEawz+3ohYnVjgyjPpdrVtNd9bTuV+1zLmMNHwh8agDtTGGb1dRLrEWf+4k+dpQRunMZ/JXf5ZbV9P21TPtb0NbEGr5swJ3fflFQtwWxTSmrA99wTb5k6UXw/C4uKeXugjEQ8nRqPq+39lcs4QOBH2tApB+L3WaKXj4f0wsm/+AaBYLyH5zDPKXsebdQ81n+xpMs4QOBTw2gDXHsdrL0oFnI7fQXwea3wVMymVlWU9w0SfdzOgvGsoIvG3D75S8I6m5ENnu4uI2oDsxqWlhqJhr+d9YySyn7rx/TXL/34HOs4AOBH2tApA2UzQY67uGqAlPKVtb5ZkJqc4Gn6gdJZzXdhxZoru29WMMKPhD41ADah8umekFn9WMqn69YaloJ/8W9SWU1u4omaq4ZbHOxgi8bcOulzwvqJmg2pSPq6Gix/IZrOQJe8BxeYDmrGbyrvYna1wxlAR8I/FgDIh3oyRdN1WhfaHAb0Wp6IdkIfnAGekqnm06s+a4f1Vyrs+xbLOADgU8NoO3/yVesHZ6jNeBCueXcDqvwvltoKrHmObtVcw1x309YwJcNuPmbzwnqsxeSLxesW6414Ey+5cQay5A6P4TevbMSyu24T72i+f/db81jAR8IfGoAPfgi+VrN+hXaH7w+13JWk0f4LtdC55rBcdMLvceWaf5fz5ElLOADgR8xIPbUkaQLZfUNWGk5pczHgDfDBsRLL+gZ0H14CQv4sgH/ffGzgvrIl6SrlLFQVmPA6fWW8/ksAx9BPdWzEkqs9dZpM7nigXks4AOBTw2g5+0kXyJ+6BntD36+3HI+n1V4/lxgKqvZd7ZUc42u6h+zgA8EfsSA2MOOkq7PxxJxdWDFmtXNlGQj0HIaxC1TTaeUvde0y9D2rQ4W8GUD/rP8M4L6pKnkmyNKtW+RWC5odTPFOnkvuA/Ot7yZErzbrLlk26rBLOADgU8NoMd8MelMwSpkdWC5oJWdLCvhu1Cd1DbivYLxWj9bG1nBBwL/w2WfFtRnrDFpC8LmCM0PcHyppZ0sMyG1NULP7u8lvYeL63119DXsYwUfCPxYAyKH2zHpycLOFA0c1wlL24iJhuePq5ltoHuvHtFcv6t2Liv4QOBTA+jpgkwa4rAtSC+wUNbsNmJ/EXDVQffG8czg39swTvdzWteOZAVfNuDfL3xKUB/tyKwbEduCNLDObja9h2sUob5OcNf+knndTu+f8jWf5b1+nCV8IPBjDYicqcmsFRR7sjTQPF3hKmUze7h64Tu3g0vF2t01w8LGqqOzZjZL+EDgUwPooaZM+3D1VkNYIm5mA10ZwVuXoHfHt3mVC4L7LyXa79vayBq+bMC/ln5SUJ8oy7RcEBvi9AJLxBPdQCfhOfkSz1pN6NiZo/tdxYOLWcMHAj/WgMhRvsxrNfVq8fHf3AoD4u3h+q8dgu78EVzht64YBIFb/9B8T//NSzzgA4FPDaBnKTMvlMVuRL3A+vwU9mTF3cnyXHxD9zt2VP6IB3zZgA+WfEJQH2TNpUoZuxH1AkvD0w1f77mP4f5bOS/4QODHGBA9RZxbiTh2IxqZMNDg46OHI3wg8GUDFEe4c6vPx1bQkEGLEtbnpxb+IMPHTsjbDXdLZvKELxvQ8uuPC+rz87k2R2ArqFFgfT6WiPOGj6sdvT+4JNoVz31O8IHAlw1QDC/g3pmCraDxAkvEsUqZx0uW0SOHRMfrs1MBHwj8sAGqyREpaQvCVlDsRjQKrHzGKmUslGWR28H0gt4brvx53u5U3fkIXzbgn4s/JqjHdqTssCNsBcUWoP4CC2WxVhPLBc3k8zGlrJfV1Fz/5qVUPPOV8IHAlw1QzExJ+UlT2I2YaGC5IFasYdEU1u1g5UJYdbnhPVzcRtTbyTIKzktNI/hA4IcNUA2sScsxX9iNmMhvA6vAu57jS1Z/8GUDbix6QFBPC5LSecYaNsRhTxavwMQap9yOGfgSgS8boBjVJA6EA+6wJwvbglgF5vM5pJStwEeJBH7z84KgnpPlSjd85WoH24KwMwWbI7A+38ydjnu4uI3IeCcrWfhwY9EDLgI/xoDogDLnQIGvt9rB+nwsEccqZVzlYK0mlgtixRoWTWHdDsPSER7wUU4CXzZAMSEub6DCZ9SZkm740Py8kEfgNy0UBPV4vhwbPlf4qBwCP8YAxWxE0YbPDb6ohC8boBpMWWHD5wIfVaGE71ogCHpTQR02fC7woWmh4FDCjzFANRXUacNnDt+phi8boDOS1WHDZwpfvvuV8BufE4R483CLbfjM4BfrwY8xwGAeboMNP2n4DUbwZQPiDCPOiA6mtOFbgy82LRQyjOC/P18QEpkEnRMdTGnDNwdfaloo5MSDLxuQwCTonOhgSht+4nd+v/DDBpgYw50RHUxpw+//mR/3sUN0fZ7CABNjuItt+OZXO3rwZQPMzECPTgV1RGcj2vDpS5buOj8e/LABFuArR7I6ouP5xPsQvhjN7WjSC4nCvzZXYYAF+IJqMGVOdEiZMzqqSYwOrPmow5ei24iu6GZKnjqlbBW+bAAD+IJyPJ9yTpZyYI1ycoTyCHflWcrKQ02Vpwsqj/lSnrejPPhC2YGubAVV9mQpmyOUVcrKckFl3Y5yA125k8UC/tVnBcGGn0b4MQbY8FMPH/V/w+tqWKEj/vYAAAAASUVORK5CYII=","rank":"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","layout":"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"},_iconCache={};
  function b64Decode(str){
    var cleanStr=String(str||'').replace(/\s+/g,'');
    try{
      if(typeof Packages!=='undefined'&&Packages.android&&Packages.android.util&&Packages.android.util.Base64){
        return Packages.android.util.Base64.decode(cleanStr,0);
      }
    }catch(e1){}
    return Packages.java.util.Base64.getDecoder().decode(cleanStr);
  }

  function icon(k){
    if(!icons||!icons[k])return '';
    if(_iconCache[k])return _iconCache[k];
    try{
      if(typeof getPath!=='function')return '';
      var path=String(getPath('hiker://files/tiankong/91porna/icons/'+k+'-'+BUILD+'.png')).replace(/^file:\/\//,'');
      if(path.charAt(0)!=='/')return '';
      var file=new Packages.java.io.File(path),bytes=b64Decode(icons[k]);
      if(!file.exists()||Number(file.length())!==bytes.length){
        var parent=file.getParentFile();
        if(parent&&parent.mkdirs)parent.mkdirs();
        var stream=new Packages.java.io.FileOutputStream(file);
        try{stream.write(bytes);}finally{stream.close();}
      }
      var uri='file://'+path;
      _iconCache[k]=uri;
      return uri;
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
  function getParamSafe(key,def){
    var v='';
    try{if(typeof getParam==='function')v=getParam(key)||'';}catch(e){}
    if(!v){try{if(typeof MY_PARAMS!=='undefined'&&MY_PARAMS&&MY_PARAMS[key]!=null)v=MY_PARAMS[key];}catch(e2){}}
    if(!v){try{if(typeof MY_URL!=='undefined'&&MY_URL){var re=new RegExp('[?&]'+key+'=([^&#]*)');var m=re.exec(String(MY_URL));if(m)v=m[1];}}catch(e3){}}
    v=String(v||'');
    return v||def||'';
  }
  function lazy(k,data){

    var target=(k==='play')?empty:(empty+'#noLoading#');
    return $(target).lazyRule(function(k,json){return $.require('ruleRepoCore').act(k,JSON.parse(json));},k,JSON.stringify(data||{}));
  }
  function link(state){
    state.slot=ns+'view.'+Date.now()+'_'+Math.floor(Math.random()*1e8);
    return $(empty+'?id='+state.slot+(state.kind!=='list'&&state.kind!=='set'&&state.kind!=='search'?'':'&p=fypage')).rule(function(json){$.require('ruleRepoCore').open(JSON.parse(json));},JSON.stringify(state));
  }
  function searchBox(d,s){
    d.push({title:'搜索',desc:'搜索片名、演员或关键词',col_type:'input',extra:{defaultValue:s.q||'',titleVisible:true},
      url:$.toString(function(){
        var kw=String(typeof input==='undefined'?'':input).replace(/^\s+|\s+$/g,'');
        if(!kw)return 'toast://请输入搜索关键词';
        return 'hiker://page/search?kw='+encodeURIComponent(kw)+'&p=fypage&rule=&simple=true';
      })});
  }
  function saved(k){
    if(k==='fav'&&getItem(ns+k,'')===''){
      try{
        var old=JSON.parse(getItem('p91_collection_favorites_v2','{}')),list=[],seen={};
        Object.keys(old).forEach(function(key){
          var x=old[key]||{},p=String(x.url||key).replace(/^https?:\/\/[^/]+/i,'').split(/[?#]/)[0].replace(/\/$/,'');
          if(valid(p)&&type(p)==='set'&&!seen[p]){
            seen[p]=1;
            list.push({path:p,title:clean(x.title)||'精选合集',desc:x.count?clean(x.count)+' 部':'精选合集'});
          }
        });
        if(list.length)setItem(ns+k,JSON.stringify(list));
      }catch(ignore){}
    }
    try{var a=JSON.parse(getItem(ns+k,'[]'));if(Array.isArray(a))return a.filter(function(x){return x&&valid(x.path);});}catch(e){}
    return [];
  }
  function remember(k,x,remove){
    var a=saved(k).filter(function(v){return v.path!==x.path;});
    if(!remove)a.unshift(x);
    setItem(ns+k,JSON.stringify(a.slice(0,k==='history'?100:500)));
  }
  function record(x,ep){
    if(getItem(ns+'private','0')!=='1')remember('history',{path:x.path,title:x.title,desc:x.desc,last:ep.path,label:ep.label});
  }
  function row(d,t,url,col,img,desc,on){
    d.push({title:t,url:url||empty,col_type:col||'text_1',pic_url:img||'',img:img||'',desc:desc||'',
      extra:on?{lineVisible:false,backgroundColor:'#29FF941F',textColor:'#E57610'}:col==='scroll_button'?{lineVisible:false,backgroundColor:'#128792A6'}:{lineVisible:false}});
  }
  function chip(d,t,url,on){row(d,(on?'● ':'')+t.replace(/^#+/,''),url,'scroll_button','','',on);}
  function br(d){d.push({col_type:'blank_block'});}
  function library(d,s){
    var a=saved(s.kind);
    if(s.kind==='fav')row(d,'稍后看   ·   '+saved('later').length+'    ›',link({kind:'later',title:'稍后看'}));
    if(s.kind==='history'){
      var off=getItem(ns+'private','0')==='1';
      chip(d,off?'无痕已开':'开启无痕',lazy('private'),off);
      if(a.length)chip(d,'清空历史',s.confirm?lazy('clear',{slot:s.slot}):lazy('switch',{slot:s.slot,kind:'history',title:s.title,confirm:true}));
      if(s.confirm&&a.length)row(d,'再次点击清空历史即可删除本机记录');
      br(d);
    }
    if(a.length)show(d,a);
    else row(d,s.kind==='later'?'暂无待看内容':s.kind==='fav'?'还没有收藏，打开详情即可加入':'暂无播放或阅读记录');
  }

  var channels={
    video:['91视频','/comic/index/video?category=play'],short:['短视频','/melonshort'],drama:['AI短剧','/ai'],
    av:['日本AV','/comic/av/cate?type=update'],anime:['动漫','/anime/'],set:['精选合集','/moviesets'],
    post:['吃瓜','/'+encodeURIComponent('黑料吃瓜')+'/'+encodeURIComponent('推荐')],book:['小说','/novels/new']
  };
  var order=['video','short','drama','av','anime','set','post','book'];
  function valid(p){
    return typeof p==='string'&&p.length<900&&!/[\s\\#;@{}]|\/\/|\.\./.test(p)&&
      /^\/(?:$|(?:comic\/(?:index|av)\/|melonshort\b|ai\b|anime\/|moviesets\b|novels\/|heiliao-chigua\/|%E9%BB%91)[\w%?&=+.,!~*'()/-]*)$/.test(p);
  }
  function type(p){
    if(/^\/melonshort\/video\/\d+$/.test(p))return 'short';
    if(/^\/comic\/index\/(av)?detail\?video_key=[\w-]+$/.test(p))return p.indexOf('avdetail')>0?'av':'video';
    if(/^\/ai\/\d+-[\w-]+$/.test(p))return 'drama';
    if(/^\/novels\/\d+$/.test(p))return 'book';
    if(/^\/heiliao-chigua\/\d+$/.test(p))return 'post';
    if(/^\/moviesets\/(people|category|brand)\/[\w-]+$/.test(p))return 'set';
    return '';
  }
  var ua='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36';
  function get(url){return String(fetch(url,{timeout:12000,headers:{Referer:base+'/', 'User-Agent':ua}}));}
  function page(p){
    if(!valid(p))throw Error('路径无效');
    var t=get(base+p);
    if(!/<html|<!doctype/i.test(t)||/Just a moment\.\.\./.test(t))throw Error('站点暂时不可用');
    return t;
  }
  function eachAnchor(t,fn){
    var r=/<a\b([^>]*?\bhref="(\/[^"]*)"[^>]*)>([\s\S]*?)<\/a>/gi,m;
    while((m=r.exec(t)))fn(entities(m[2]),m[3],m[1]);
  }
  function cards(t,id){
    var out=[],seen={};
    eachAnchor(t,function(p,b,attrs){
      var k=type(p);
      if(!k||!valid(p)||seen[p]||/post-ad-poster/.test(b))return;
      if(id&&id!=='search'&&id!=='related'&&k!==(id==='anime'||id==='contents'?'video':id)&&!(id==='contents'&&k==='av'))return;
      var img=entities(cap(b,/data-src="([^"]+)"/)),title=clean(cap(b,/<h[23][^>]*>([\s\S]*?)<\/h[23]>/)||cap(attrs,/\btitle="([^"]+)"/)||cap(b,/\balt="([^"]+)"/));
      if(k==='post'&&(!title||/^top-\d+$/i.test(title)))title=clean(cap(b,/<span class="search-history__hot-text--item"[^>]*>([^<]+)/));
      if(!title||/^top-\d+$/i.test(title)||(!img&&k!=='post'&&k!=='book'))return;
      var info=clean(b),desc=cap(info,/\b((?:\d+:)?\d{1,3}:\d{2})\b/)||cap(info,/(第[\d-]+集|更新至\s*\d+集|视频数量：[\d,]+|热度\s*\d+|\d{4}-\d\d-\d\d)/);
      seen[p]=1;
      if(validImage(img))putMyVar(ns+'cover.'+p,img);
      out.push({title:title,path:p,desc:desc||channels[k][0]});
    });
    return out;
  }
  function info(t){
    var raw=cap(t,/const _detail_\s*=\s*(\{[^\n]+?\})\s*;?\s*(?:\r?\n|<\/script>)/);
    try{return JSON.parse(raw);}catch(e){return {};}
  }
  function episodeList(t,x){
    var a=[],seen={},book=type(x.path)==='book';
    if(book)a.push({path:x.path,label:'第1章'});
    eachAnchor(t,function(p,b){
      if(p.indexOf(x.path+'/')!==0||!valid(p)||seen[p])return;
      var m=(book?/\/chapter-(\d+)\/$/:/\/episode-(\d+)$/).exec(p);
      if(!m||book&&+m[1]===1)return;
      seen[p]=1;
      a.push({path:p,label:'第'+Number(m[1])+(book?'章':'集')});
    });
    return a.sort(function(a,b){return parseInt(a.label.slice(1),10)-parseInt(b.label.slice(1),10);});
  }
  function requestMedia(id,post,path){
    if(!/^\d+$/.test(id))throw Error('无效编号');
    var u=base+'/api/'+(post?'posts':'videos')+'/'+id+'/playback';
    var j=JSON.parse(String(fetch(u,{method:'POST',body:'{}',timeout:12000,headers:{'Content-Type':'application/json','User-Agent':ua,Origin:base,Referer:base+path}})));
    if(+j.status!==1||!j.data||String(j.data.id)!==String(id))throw Error('暂无播放源');
    return j.data;
  }
  function stream(u,cdn){
    u=entities(u);
    if(!/^https:\/\/(?:[\w-]+\.)+[a-z]{2,}\/[\w./%-]+\.(?:m3u8|mp4)(?:\?[\w.=&%+/-]+)?$/i.test(u))throw Error('地址不可用');
    var h=['Referer@'+base+'/','Origin@'+base];
    if(cdn&&cdn.m3u8Enabled&&/^x-cdn-auth$/i.test(cdn.authKey)&&/^[\w.-]+$/.test(cdn.authValue))h.push(cdn.authKey+'@'+cdn.authValue);
    return u+';{'+h.join('&&')+'}#isVideo=true#';
  }
  function play(x){
    var item=x.item,k=type(item.path),ep=x.ep||{path:item.path,label:item.desc},t,data,url;
    if(!valid(ep.path)||!k)throw Error('无效条目');
    if(k==='short'){
      t=page(item.path);
      var r=/data-id="(\d+)"\s+data-url="([^"]+)"/g,m;
      while((m=r.exec(t)))if(m[1]===item.path.split('/')[3]){url=stream(m[2]);break;}
    }else if(k==='drama'){
      t=page(ep.path);
      var list=JSON.parse(cap(t,/"playlist"\s*:\s*(\[[\s\S]*?\])/));
      list.forEach(function(e){if(e.url===ep.path)url=stream(e.play);});
    }else{
      var id=x.id||cap(page(item.path),/data-video_id\s*=\s*"(\d+)"/);
      data=requestMedia(id,k==='post',item.path);
      if(k==='post')url=stream(data.videos[x.index||0].url,data.cdn);
      else url=stream(data.streams.main||data.streams.hevc,data.cdn);
    }
    if(!url)throw Error('未找到对应的播放源');
    record(item,ep);return url;
  }
  function favorite(x){return saved('fav').some(function(y){return y.path===x.path;});}
  function act(k,x){
    base=current();
    if(k==='play'){
      try{return play(x);}catch(e){var p=x.ep?x.ep.path:x.item.path;return valid(p)?'video://'+base+p:'toast://地址无效';}
    }
    if(k==='reset')return setDomain(fallback);
    if(k==='editor')putMyVar(ns+'editor',getMyVar(ns+'editor','0')==='1'?'0':'1');
    if(k==='switch')putMyVar(x.slot,JSON.stringify(x));
    if(k==='later')remember('later',x.item,saved('later').some(function(o){return o.path===x.item.path;}));
    if(k==='fav')remember('fav',x.item,favorite(x.item));
    if(k==='clear'){setItem(ns+'history','[]');clearMyVar(x.slot);}
    if(k==='layout'||k==='private'||k==='large')setItem(ns+k,getItem(ns+k,'0')==='1'?'0':'1');
    refreshPage(false);return empty;
  }
  function feed(id,p){return {kind:'list',id:id,title:channels[id][0],path:p||channels[id][1]};}
  function route(x){
    var k=type(x.path);
    if(k==='short')return lazy('play',{item:x});
    return link({kind:k==='set'?'set':'detail',item:x,title:x.title,path:x.path});
  }
  function show(d,a){
    var wide=getItem(ns+'layout','0')==='1',favs=saved('fav').map(function(x){return x.path;});
    a.forEach(function(x){
      var k=type(x.path),short=k==='short',img=getMyVar(ns+'cover.'+x.path,''),fav=favs.indexOf(x.path)>=0;
      var desc=x.label?'上次 · '+x.label:x.desc;
      row(d,x.title,route(x),wide?'movie_1_left_pic':short||k==='book'||k==='drama'?'movie_3':'movie_2','',(short?'▶  ':'')+desc);
      bindImage(d[d.length-1],img,x.path,false);
      var ex=d[d.length-1].extra;
      ex.pageTitle=x.title;
      ex.longClick=[
        {title:fav?'取消收藏':'加入收藏',js:$.toString(function(json){return $.require('ruleRepoCore').act('fav',{item:JSON.parse(json)});},JSON.stringify(x))},
        {title:'加入或移出稍后看',js:$.toString(function(json){return $.require('ruleRepoCore').act('later',{item:JSON.parse(json)});},JSON.stringify(x))},
        {title:'打开原页',js:$.toString(function(u){return u;},base+x.path)},
        {title:'复制链接',js:$.toString(function(u){return 'copy://'+u;},base+x.path)}
      ];
    });
  }
  function menu(d,s){
    var logo=icon('logo');
    row(d,'91porna',base+'/',logo?'icon_1_left_pic':'text_1',logo,'今日放映   /   18+');
    searchBox(d,s);
    [['短视频','grid',link(feed('short'))],['热榜','rank',link(feed('video','/comic/index/video?category=now_month_hot'))],
      ['收藏','shelf',link({kind:'fav',title:'我的收藏'})],['历史','clock',link({kind:'history',title:'播放与阅读'})],
      [getItem(ns+'layout','0')==='1'?'网格':'列表','layout',lazy('layout')]].forEach(function(a){
        var u=icon(a[1]);row(d,a[0],a[2],u?'icon_5':'scroll_button',u);
      });
    br(d);
  }
  function tabs(d,s){
    order.forEach(function(id){
      var v=feed(id);v.slot=s.slot;v.kind=s.kind;
      chip(d,v.title,lazy('switch',v),s.id===id);
    });
    br(d);
  }
  function filters(d,s,t){
    var seen={},count=0;
    function add(label,path){
      if(!valid(path)||seen[path]||!label)return;
      seen[path]=true;count++;
      chip(d,clean(label),lazy('switch',{kind:s.kind,id:s.id,path:path,title:channels[s.id][0],slot:s.slot}),s.path===path);
    }
    var id=s.id;
    if(id==='video'){
      var names=['正在播放','最新','当前热播','本月最热','上月最热','原创','高清','10分钟以上','20分钟以上','本月收藏','收藏最多','本月讨论'];
      'play new_update now_hot now_month_hot month_hot original hd ten_minutes twenty_minutes now_month_collect max_collect now_month_comment'.split(' ').forEach(function(k,i){add(names[i],'/comic/index/video?category='+k);});
    }else if(id==='av'){
      ['update','new','hot','play'].forEach(function(k,i){add(['更新','新作','人气','热播'][i],'/comic/av/cate?type='+k);});
      eachAnchor(t,function(p,b){if(/^\/comic\/av\/relvideo\?model=\d+&type=(theme|tag)&order=week$/.test(p)&&count<14)add(clean(b),p);});
    }else{
      add('全部',channels[id][1]);
      if(id==='anime'||id==='drama')add('热门',channels[id][1]+'?sort=hot');
      var rules={short:/^\/melonshort\/[a-z-]+$/,anime:/^\/anime\/[a-z0-9-]+\/$/,drama:/^\/ai\/[a-z-]+$/,set:/^\/moviesets\/(brand|rank|people|category)$/,post:/^\/%E9%BB%91[^?]+$/,book:/^\/novels\/[a-z-]+\/new$/};
      eachAnchor(t,function(p,b){
        if(!rules[id]||!rules[id].test(p))return;
        var label=clean(b);if(label&&label.length<=10)add(label,p);
      });
    }
    if(count)br(d);
  }
  function listing(d,s,pg){
    var path=pg===1?s.path:getMyVar(s.slot+'.next','');
    if(!path)return;
    var t=page(path),a=cards(t,s.kind==='set'?'contents':s.id);
    var next=entities(cap(t,/href="(\/[^"]+)"\s+rel="next"/));
    putMyVar(s.slot+'.next',valid(next)&&next!==path&&a.length?next:'');
    if(pg===1){
      if(s.kind==='set')header(d,s.item,t);
      else if(s.kind!=='search')filters(d,s,t);
      if(!a.length)row(d,'未找到内容 · 打开原页查看',base+path);
      else if(s.id==='short')row(d,'▶  点按播放    ·    长按收藏',empty,'long_text');
      else if(s.kind==='home')row(d,'▍'+channels[s.id][0]+'   ·   '+(d.filter(function(v){return v.col_type==='scroll_button'&&v.title.indexOf('● ')===0;}).pop()||{title:'● 精选'}).title.slice(2));
    }
    show(d,a);
  }
  function header(d,x,t){
    var meta=info(t),k=type(x.path),on=favorite(x),poster=meta.poster||getMyVar(ns+'cover.'+x.path,'');
    var by=clean(meta.user_name),date=clean(meta.times).slice(0,10),views=Number(meta.view_count)||0;
    var stats=[x.desc,date===x.desc?'':date,views?(views>=10000?(views/10000).toFixed(1)+'万':views)+' 次观看':''].filter(Boolean);
    var video=k==='video'||k==='av',id=cap(t,/data-video_id\s*=\s*"(\d+)"/);
    var main=video?lazy('play',{item:x,id:id}):base+x.path;
    row(d,x.title,main,k==='book'||k==='drama'?'movie_1_vertical_pic_blur':'movie_1_left_pic','',[by,stats.join('  ·  ')].filter(Boolean).join('\n'));
    bindImage(d[d.length-1],poster,x.path,false);
    if(video){
      var mark=icon('grid');
      row(d,'立即播放',main,mark?'icon_1_left_pic':'text_center_1',mark,'',true);
    }
    var later=saved('later').some(function(y){return y.path===x.path;});
    row(d,on?'已收藏':'收藏',lazy('fav',{item:x}),'text_4','','',on);
    row(d,later?'已待看':'稍后看',lazy('later',{item:x}),'text_4','','',later);
    row(d,'复制','copy://'+base+x.path,'text_4');
    row(d,'原页',base+x.path,'text_4');
    var author=cap(t,/href="(\/comic\/index\/publicvideo\?user_id=\d+)"/);
    if(author&&by)chip(d,'作者作品',link({kind:'search',id:'video',title:by+' 的作品',path:author}));
    if(video)chip(d,'备用播放','video://'+base+x.path);
    var tags={},words=clean(cap(t,/<p>\s*关键词[：:]([^<]*)<\/p>/));
    (String(meta.tag||'')+','+words).split(/[,，#\s]+/).forEach(function(raw){
      var v=clean(raw);
      if(!v||v.length>22||tags[v])return;
      tags[v]=1;chip(d,v,link(query(v)));
    });
    br(d);
  }
  function reading(d,s){
    var t=page(s.ep.path),body=cap(t,/<article class="[^"]*novel-reader-text[^"]*">([\s\S]*?)<\/article>/);
    var parts=body.split(/<\/p>/).map(clean).filter(Boolean);
    if(!parts.length){row(d,'打开原站阅读',base+s.ep.path);return;}
    function nav(){
      var i=s.index;
      function go(n){var num=s.numbers[n];return lazy('switch',{kind:'read',slot:s.slot,item:s.item,title:s.title,index:n,numbers:s.numbers,ep:{path:s.item.path+(num===1?'':'/chapter-'+num+'/'),label:'第'+num+'章'}});}
      if(i>0)chip(d,'‹ 上一章',go(i-1));
      chip(d,s.ep.label,base+s.ep.path,true);
      if(i+1<s.numbers.length)chip(d,'下一章 ›',go(i+1));
      chip(d,getItem(ns+'large','0')==='1'?'标准字':'大字',lazy('large'));br(d);
    }
    nav();
    for(var i=0;i<parts.length;i+=10)d.push({title:parts.slice(i,i+10).join('\n\n'),col_type:'long_text',extra:{textSize:getItem(ns+'large','0')==='1'?20:16,lineSpacing:5,lineVisible:false}});
    nav();record(s.item,s.ep);
  }
  function article(d,x,t){
    var body=cap(t,/<article class="ql-editor[^>]*>([\s\S]*?)<\/article>/),r=/<(?:p|h2|h3)\b[^>]*>([\s\S]*?)<\/(?:p|h2|h3)>|data-playback-post="(\d+)"/g,m,index=0;
    var clips=[],rx=/data-playback-post="(\d+)"/g,z;
    while((z=rx.exec(body)))clips.push(z[1]);
    clips.forEach(function(id,i){
      row(d,'▶  '+(clips.length>1?'视频 '+(i+1):'播放视频'),lazy('play',{item:x,id:id,index:i}),'text_center_1','','',true);
    });
    while((m=r.exec(body))){
      if(m[2])continue;
      var txt=clean(m[1]),u=entities(cap(m[1],/data-src="([^"]+)"/));
      if(/^(您可能感兴趣|关键词[：:])/.test(txt))break;
      if(txt&&!/推荐指数|点击进入|\uFFFD/.test(txt)){
        row(d,txt,empty,'long_text');
        d[d.length-1].extra.textSize=15;d[d.length-1].extra.lineSpacing=3;
      }
      if(validImage(u)){
        row(d,'',base+x.path,'pic_1_full');
        bindImage(d[d.length-1],u,'',true);
      }
    }
    if(!body)row(d,'打开原文',base+x.path);
    else record(x,{path:x.path,label:'图文'});
  }
  function detail(d,x){
    var k=type(x.path),t=page(x.path);header(d,x,t);
    if(k==='post')article(d,x,t);
    else if(k==='drama'||k==='book'){
      var eps=episodeList(t,x),last=saved('history').filter(function(o){return o.path===x.path;})[0],pos=0;
      eps.forEach(function(e,i){if(last&&e.path===last.last)pos=i;});
      var numbers=eps.map(function(e){return parseInt(e.label.slice(1),10);});
      function target(i){
        if(k==='drama')return lazy('play',{item:x,ep:eps[i]});
        return link({kind:'read',title:x.title,item:x,index:i,ep:eps[i],numbers:numbers});
      }
      if(eps.length){
        row(d,(last?'继续 · ':k==='book'?'开始阅读 · ':'▶  播放 · ')+eps[pos].label,target(pos),'text_center_1','','',true);
        if(eps.length>1){
          row(d,'▍'+(k==='book'?'章节':'选集')+'  ·  '+eps.length);
          eps.forEach(function(e,i){row(d,e.label,target(i),'text_3','','',i===pos);});
        }
      }else row(d,'打开原页观看',base+x.path);
    }
    var related=cards(t,'related').filter(function(v){return v.path!==x.path&&type(v.path)===k;}).slice(0,8);
    if(related.length){row(d,'▍相关推荐   ·   '+related.length);show(d,related);}
  }
  function open(initial){
    base=current();jobs=[];sequence="p91_"+Date.now()+"_"+Math.floor(Math.random()*1e7);
    var d=[],s=initial,pg=Number(typeof MY_PAGE==='undefined'?1:MY_PAGE)||1,key=s.slot;
    try{
      var state=getMyVar(key,'');
      if(state)s=JSON.parse(state);
      if(pg===1){
        if(typeof addListener==='function'&&s.kind!=='home')addListener('onClose',$.toString(function(k){clearMyVar(k);clearMyVar(k+'.next');},key));
        setPageTitle(s.kind==='home'?'91porna':s.title);
        putMyVar(key+'.next','');
      }
      if(s.kind==='home'||s.kind==='list'||s.kind==='search'||s.kind==='set'){
        if(pg===1){
          if(s.kind==='home'){
            if(getMyVar(ns+'editor','0')!=='1')menu(d,s);
            if(address(d)){setResult(d);return;}
          }
          if(s.kind==='search'&&s.q)searchBox(d,s);
          else if(s.kind!=='set')tabs(d,s);
        }
        listing(d,s,pg);
      }else if(pg===1){
        if(s.kind==='detail')detail(d,s.item);
        else if(s.kind==='read')reading(d,s);
        else library(d,s);
      }
    }catch(e){
      row(d,'加载失败 · 点击重试',lazy('retry'));
      row(d,'打开原页 ›',base+(s.ep?s.ep.path:s.item?s.item.path:s.path||'/'));
    }
    finish(d,pg,key);
  }
  function home(){var s=feed('video');s.kind='home';s.slot=ns+'home';open(s);}
  function query(q){return {kind:'search',id:'search',q:q,title:'搜索 · '+q,path:'/comic/index/search?keyword='+encodeURIComponent(q),slot:ns+'search.'+encodeURIComponent(q)};}
  function search(){
    var q=String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParamSafe('kw',''));
    try{q=decodeURIComponent(q);}catch(e){}
    q=clean(q).slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
    if(!q){var d=[];searchBox(d,{});setResult(d);return;}
    open(query(q));
  }
  // Only the website's public image worker runs inside the browser worker context.
// Its dependencies are downloaded at runtime from the original host and pinned.
var coverRoot='hiker://files/tiankong/91porna/cache/thumbs/', jobs=[], sequence='';
function validImage(src){
  return /^https:\/\/(?:[\w-]+\.)+efzstic\.cn\/[\w./%-]+\.(?:png|webp|jpe?g)(?:\?[\w.=&%+/-]+)?$/i.test(String(src||''));
}
function digest(s){
  var j=Packages.java,bytes=new j.lang.String(String(s)).getBytes('UTF-8');
  var b=j.security.MessageDigest.getInstance('SHA-256').digest(bytes),out='';
  for(var i=0;i<b.length;i++)out+=('0'+(b[i]&255).toString(16)).slice(-2);
  return out;
}
function dependency(path,sha){
  var key=ns+'resource.'+sha,body=getMyVar(key,'');
  if(!body||digest(body)!==sha){
    body=get(fallback+path);
    if(digest(body)!==sha)throw Error('站点图片组件已更新');
    putMyVar(key,body);
  }
  return body;
}
function workerCode(){
  var lib=dependency('/static/web/js/lib/crypto.js','769a555de553babc35a3338f344dd7aa16260c93cea2c7db290707c90484e7cc');
  var client=dependency('/static/web/js/plugins/crypto-worker.js','f27035ea7aa77b1f848ee6c91911a5567875809f006741a528d3df0be23a1e9d');
  return lib+';\n'+client.replace('importScripts("/static/web/js/lib/crypto.js");','');
}
function fileFor(key){
  if(!/^[a-f0-9]{32}$/.test(key))throw Error('封面缓存编号无效');
  var path=String(getPath(coverRoot+key+'.jpg')).replace(/^file:\/\//,'');
  if(path.charAt(0)!=='/')throw Error('缓存路径无效');
  return new Packages.java.io.File(path);
}
function coverKey(src,path){
  return digest(path?'work:'+path:'photo:'+src.split('?')[0]).slice(0,32);
}
function diskImage(key){
  try{var f=fileFor(key);return f.isFile()&&f.length()>100?'file://'+f.getAbsolutePath():'';}catch(e){return '';}
}
function trimCache(folder){
  var files=folder.listFiles(),a=[];
  for(var i=0;files&&i<files.length;i++){
    var f=files[i];if(f.isFile()&&/^[a-f0-9]{32}\.jpg$/.test(String(f.getName())))a.push(f);
  }
  if(a.length>320){
    a.sort(function(a,b){return Number(a.lastModified())-Number(b.lastModified());});
    for(i=0;i<a.length-280;i++)a[i]['delete']();
  }
}
function receive(id,key,data,photo){
  if(!/^p91_\d+_\d+_\d+$/.test(id)||data.length>1100000||!/^\/9j\/[A-Za-z0-9+/=]+$/.test(data))return 'invalid';
  var bytes=b64Decode(data),len=bytes.length;
  if(len<100||(bytes[len-2]&255)!==255||(bytes[len-1]&255)!==217)return 'invalid';
  var f=fileFor(key),dir=f.getParentFile();
  dir.mkdirs();
  var out=new Packages.java.io.FileOutputStream(f);
  try{out.write(bytes);}finally{out.close();}
  var u='file://'+f.getAbsolutePath();
  var patch={img:u,pic_url:u,extra:{id:id}};
  if(photo)patch.url='pics://'+u;
  try{updateItem(patch);return 'ok';}catch(e){return 'cached';}
}
function bindImage(row,src,path,photo){
  var key='',cached='';
  try{key=coverKey(src,path);cached=diskImage(key);}catch(e){}
  var id=sequence+'_'+jobs.length;
  if(!cached&&validImage(src)){
    jobs.push({id:id,key:key,src:src,photo:!!photo});
    row.extra.id=id;
  }
  var image=cached||icon('logo');
  row.pic_url=image;row.img=image;
  if(cached&&photo)row.url='pics://'+cached;
}
// The WebView callback has no module context. Resolve its cache root on the host.
function receiverSource(){
  var root=String(getPath(coverRoot+'cover.jpg')).replace(/^file:\/\//,'').replace(/\/cover\.jpg$/,'');
  if(root.charAt(0)!=='/')throw Error('缓存目录无效');
  return 'hiker://empty@lazyRule=.js:(function(id,key,data,photo){try{'+
    'var folder='+JSON.stringify(root)+';'+
    'var b64Decode=('+b64Decode.toString()+');'+
    'var fileFor=('+cacheFile.toString()+');'+
    'return ('+receive.toString()+')(id,key,data,photo);'+
    '}catch(e){return "write-error";}})(';
  function cacheFile(key){
    if(!/^[a-f0-9]{32}$/.test(key))throw Error('bad cache id');
    return new Packages.java.io.File(folder,key+'.jpg');
  }
}
function runBatch(code,items,receiver){
  var bridge=window.fy_bridge_app||window.fba,bar=document.getElementById('bar'),label=document.getElementById('label');
  if(!bridge||!bridge.parseLazyRule){
    window.coverAttempts=(window.coverAttempts||0)+1;
    if(window.coverAttempts<20){setTimeout(function(){runBatch(code,items,receiver);},150);return;}
    label.textContent='当前海阔版本缺少图片更新接口';return;
  }
  var reason="",worker,done=0,miss=0,pos=0,late=0,timers={},pending={};
  function msg(s){label.textContent=s;}
  function complete(i,ok){
    if(!pending[i])return;
    delete pending[i];clearTimeout(timers[i]);done++;if(!ok)miss++;
    bar.style.width=(100*done/items.length)+'%';
    if(done===items.length){
      worker.terminate();
      msg(miss?(reason||'图片加载失败')+' '+miss+'/'+items.length+' · 重试':late?'封面已缓存 · 点此刷新':'封面已加载 · 点此刷新');
      if(!miss&&!late)bar.style.opacity='0';
    }else{msg('封面  '+done+' / '+items.length);next();}
  }
  function next(){
    if(pos>=items.length)return;
    var i=pos++;pending[i]=true;
    timers[i]=setTimeout(function(){complete(i,false);},15000);
    worker.postMessage({type:'image',data:items[i].src,key:String(i)});
  }
  function result(e){
    var m=e.data,i=Number(m.key),it=items[i];
    if(!pending[i])return;
    if(!m.result||!m.result.url){complete(i,false);return;}
    var img=new Image();
    img.onerror=function(){complete(i,false);};
    img.onload=function(){
      try{
        var cv=document.createElement('canvas'),scale=Math.min(1,(it.photo?1080:640)/img.width,2000/img.height);
        cv.width=Math.max(1,Math.round(img.width*scale));cv.height=Math.max(1,Math.round(img.height*scale));
        cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
        var jpeg=cv.toDataURL('image/jpeg',0.86).split(',')[1];
        // Keep individual strings below Rhino's constant pool limit.
        var chunks=JSON.stringify(jpeg.match(/.{1,8192}/g));
        var args=JSON.stringify(it.id)+','+JSON.stringify(it.key)+','+chunks+'.join(""),'+String(!!it.photo);
        var status=String(bridge.parseLazyRule(receiver+args+')')).trim();
        if(status==='write-error')reason='缓存写入失败';
        else if(status==='invalid')reason='图片格式无效';
        else if(status!=='ok'&&status!=='cached')reason='封面回填失败';
        if(status==='cached')late++;
        complete(i,status==='ok'||status==='cached');
      }catch(err){reason='图片传输失败';complete(i,false);}
      finally{URL.revokeObjectURL(m.result.url);}
    };
    img.src=m.result.url;
  }
  document.body.onclick=function(){if(bridge&&bridge.refreshPage)bridge.refreshPage(false);};
  try{
    worker=new Worker(URL.createObjectURL(new Blob([code],{type:'application/javascript'})));
    worker.onmessage=result;
    worker.onerror=function(){msg('图片组件加载失败 · 点此重试');};
    for(var i=0;i<Math.min(4,items.length);i++)next();
  }catch(e){msg('当前浏览器组件无法加载封面');}
}
function loader(){
  var code=workerCode();
  var json=JSON.stringify([code,jobs,receiverSource()]).replace(/</g,'\\u003c');
  var html='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0 14px;text-align:center;font:11px/16px sans-serif;color:#a46624}#bar{background:#ff982e;width:0;height:2px;border-radius:3px;transition:.2s}</style><body><div id="bar"></div><span id="label">加载封面…</span><script>('+runBatch.toString()+').apply(null,'+json+');</script></body>';
  return 'data:text/html;charset=utf-8,'+encodeURIComponent(html);
}
function finish(d,pg,key){
  if(!jobs.length){
    // Keep the single browser row available for a later uncached page.
    if(pg===1&&getMyVar(key+'.next',''))d.unshift({col_type:'x5_webview_single',desc:'20&&list',url:'data:text/html;charset=utf-8,%3Cbody%3E',extra:{showProgress:false}});
    setResult(d);return;
  }
  var u='';
  try{
    u=loader();
    if(pg===1){
      var first=0;
      while(first<d.length&&!(d[first].extra&&d[first].extra.id))first++;
      d.splice(first,0,{col_type:'x5_webview_single',desc:'20&&list',url:u,extra:{showProgress:false,imgLongClick:false}});
    }
  }catch(e){d.push({title:'封面组件暂不可用 · 重试',col_type:'text_center_1',url:lazy('retry')});}
  setResult(d);
  if(pg>1&&u&&typeof refreshX5WebView==='function')refreshX5WebView(u);
  try{trimCache(fileFor('00000000000000000000000000000000').getParentFile());}catch(ignore){}
}

  return {home:home,open:open,act:act,search:search,setDomain:setDomain,cards:cards,episodeList:episodeList,feed:feed,info:info,valid:valid};
})();
