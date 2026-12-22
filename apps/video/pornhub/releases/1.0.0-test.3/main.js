(function(){

/* Tiankong Pornhub V1.0.0-test.3 (Build 10403) — Clean Single-File Local-First Edition */
var PH = (function(){
  var VERSION = "1.0.0-test.3";
  var BUILD = 10403;
  var DIR = "hiker://files/tiankong/Pornhub";
  var CORE_PATH = "hiker://files/tiankong/Pornhub/main.js";
  var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
  var ICON_B64 = {"logo":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADWUlEQVR42u2dP4gTURDGc8ZzPXO5M94oWFwh5AqLK0QORNRCRERWCwVBJRYKcmghKCisgkELwRSa0tIupaWlnaWlWGgppLGLnTx58NY/B9Ek+3bnZfMb+Npk5/v2vZ15f2YqFQzDMAzzbCLSFJFYRDZFJBGR9hQicc9v/WiGTngkIi0R6YlIX0RMCdF3/lk/o5De9K6IDEpK+jAMnN9NzTe+M2OkD0On0BHh5sTPEP8XLB9xEeQnkP1PJHmS34XgkdCF/DKJwLSjOB25Dy5kTo44a6hJtJM9OoomFYA431OeMGmGC3n+0CTqmZaoyM39A0jzvnYUjSpAC8JyQWtUAXqQlQt6owrQh6x89hOIfkKPhsh8lTNjtwfq5c8ONxvmxvG6aZ+rmecXdk0d7HPb57d+eBRgM/eFt/tnFs2HB9uNeVkpDaw/1q/cF+jcaYCJfvzykSXz6VG1VMRvhfXP+plBgHYuAtjhWmbit8L6G4wAs0Z+RhH8CmCH4yySn2KC6civAGWf80f5JqgJYKOCWSY/xZjRkT8ByhZqZglRCxfAJieQ/xtjJGt+BLAZYt5O2Wz0e2duKgSwfBQqQBGhpxVgbXXFdC8tmB8vShOS+hHAklOEAOn/rR/YY15dWQhWgD+ftZQCpNhYa5jX13YigJYAKY4dbJje9QgBtJ06tb7bvLkZIYCyUyY+tGze3tqBAFoCpLi4sWze3ZlHAC0BUlw9umTe35tHAC0BfiWMJ+qFLJkgwH9w+2TdfHxYRQAtAVLcPb1ovjyuIoCWACmSszXz9ek2BNASwGLfXjFPztfMt2dzCKAhQIrV/SuZV14RgBHANwABiILIAxCATJi1IFZDWQ1lP4AdMQRgT5hTEQjAuSBOxpX1ZBxnQ5XPhnI6Wvl0NPcDlO8HcEMmgBsy3BFTviPGLckAbklyT5ib8tyUp1aEXwGolqJcLYV6Qcr1gqiYpVwxi5px2hV0qZqoWDWRuqFh1A2lcq5y5VxqR2vWjqZ6egA9ZYiGlPsH0EFDuYMGPWQC6CFDZqzcRYk+YgG1NSQqop3hbJPPdBRAN1X6CQfQT5iO2gF01KanfAA95YeMiJZbyi7rfkLf+ddSe+PHHBmx22NO3GmLaUPinj8O5k3HMAzzZz8BdjOtOls2efgAAAAASUVORK5CYII=","categories":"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","creators":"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","shorts":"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","playlists":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHUklEQVR42u2du3MbVRTGXdhJkBJLlrRuNAOli3SuGGZUhaHPP4ArNXEeVKaKg3DMOokcW4ntyFKggAJcMcx4DCSAIMHD0ISGMYaogEopJMeyXnt3Yx3mrK4U2WNJq33v6p6Zr1Xx+7R3z94999uhIVasWLFidVKJ66FJcT00Ja6HeDEZ2iDJ0DZJhrIkGSyQB0FCHgTrVISsBQvCWjArrAW2hbXAhrAW4IXVwJSwGphkJJUCT3ERMcXFxPVQRlwPEXE9BLKSISAtBYE8OKa1IAiyAq+1ekSkthLI1FbGYrWVsQgj3VZSirsgprikmOJyYoqDFnT94ENtBTX2WvfHcrX7Y8na/bELgwk9zfmlFDcjpbgdGXpT5sA/qnv+neo9/0z1nt8/CODDUpqLSymOSO3grYMP1dci1YQ/Xk34w24E75XSHC+luTqCtyF8qCZaqlcTPr6a8HndAj8qpbmclG6Atzl8qCZ8sirLvlxl2Rd1MPjxCSnNbcrgnQe/XZuVJd+E0+Djv564AD5UlmSRytJo1Cnwky3w7oAPlaVRWeW7o0n7gn84HpbS4xkXw28qU747GrYb/EkpPZ4dAPgNLY5my4vnJu0CPyKlxwsDBB/Ki+dQhfLiuYgd4JcGEH5TpVLcIhPoslMYYPhQissqlOImL0f0hptl8Js6my3dORs2s9XMMPgt+FC6IyvD+nzr4DeVNBp+lMHvCB8ObsuKGgV/wmXbC0bAh4PbXnJw2zthgAGu2FgzGn5Dt7ybRmwpM/jK4DcV1Qu+16H7+VbCR+WKC16vHgbwDH7f8KG4IIvX4x1uncFXBR+KC556ccET1mJAnMFXDb+puJbREU3TC9LPH0B972+wWx0WdkF4dMUM+FDkPaTIe/ofeaFzO5rg272ER5eNht/UjBoDNA1N2fGff9KVYAJ82Oc9O2rGBTWt+U4pE+DD/idvoJSPQdJZTU03XEdcAflds+Cjkv0YoHlQVspcs/894PvLZsFH5foZEdel1UQTbNkF5XfNhg/787IiSgyIsT7fEPiomJJTKRkG3xD4sD9/JqPEAMLgGwIfXt48Q5ScyWLwjYHf1GQ3A6YYfEPho6a6GcAz+IbCR3XeoqZHQRl84+DDy7kzGx0NoOdwGXzj4KO2uxmQZfANhQ8v505nuxggn0DXDb740zWoF3Zt+CT8F9S+m7YCPuzNnS50NqBx/F83+HavdhNMgg97H58m3Qyo67Xs2PGff9KVYDJ8VL23ATqs+U4pk+H3NIDodcN1yhVgMvweS1Aj8kWXbkf88ar97wHfTpsNH/ZiXW7CNG9Ht1ZT/OGqfbsga+DDXuxUtosBctgR6/ONg4/a7mbAhpvhC7/OWw0fCrFTG90M4N38z0cDDveeQ/WbKavgQ+GjU50342jGmmuXHTSgWdLzLSh/9o7Z8FFT3QyYdPOa325AazLi9wQU74TMgo/qfqSVBty58oZ7kgFY9fILqG5NmwGf9HwnTNMFXdntCE/nu7an0n9PoPzFe0bBR2UUGCBHO7qy1exlQLPIs0+huPyW3vChcGMkpsSAiFv7fKUGyMuSWIbq4w/1hI9SlitBczU1wyePr8oTyJY+6fLqDGjWq9wfUP7qoh7wc4pnQ2moqWb4lu/1bE0f6fOFpzdV/xb5cwP2V8+rhY9K9mPABa3LzqEN9oDk3c62Pl+LAS1Tf5lTAx/yN0b6S+mlibKq13y7VPtDluYrYOW8Wvg7fZ+QoXG+qm+4drkC2h+w1BjwKvcMSl9eVLvsIHzUjBoD/DTOV1W3Izy+YrkB1a1LRw14otyARhc0o2XNb8In+dkRdbnUNEtZdauJJljVBR2Hjw9XSg0gzx7C/tKbesCH/OyIumOq1IAwzVJ2xX5+LwOkf59A6fN3tbSax+HX87Mj2pK0aJC1K16mdDLgsPQCKpuXtPb5x+GjtEUVUAO8NMja8W+yaicYIPy2DPsLQSPg5/KzI/oksGOKuBteI7YbIP6zBQfpt/V4wj0JPkrf5CyaIu7od7howGHhOVS+fl+vvZ1O8PUNbJINWPJN0BRxx75ARwN03FjrBJ/kZ4eNibvHCPcBml5QAx/ys8PGxtxjhDuD3xG+OfH2NMKdwT8K35zgVmpAmEa4M/gN+Nn89WFzvymA+fk0wn3Q4Rfy14et+ZYA5ufTCPdBhV/KXx+29hsCmJ9PI9wH8Z9vj+9SYn4+jXAfpDXfXl9pxfx8jHAfhG7H9Btun0YkWZ9vcWGEO00Rdwt8YvgTrv4meCcwRdwF8DcN29sxxYhb3igNsnYa/JzuW8pWFaaIY5A1zVK2O3x8jcjr9jLFXkZ4wpilTON87QYfpxfimt/hOsII3uPHOF9MlLUB/B2c21E9OuL0wkRZDDXFXE0T4edwVrPvcUHXmzH/RgSjHTFdEAPu9DyZgocjcD5f8Yg4q6EhDLjDjDWM+cKkKQw7wrwdjHzBI/+Yu0BF8AQ6HoLGc7h4FBRPI+KBuJ5nslixYsVqcOt/rySBN77R/pIAAAAASUVORK5CYII=","gifs":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHyklEQVR42u2dzW8aRxjGfbDzAYnBwLoH+iH14rvvPuVcJY1694n+Ca7SKk5oTHAcXIfYxny010pWmvTQnFpVVE7cpo1a9eQTpx5CpYJtDCzMbspbvcuAIfXC7gxfu8xIj6JIiwS/B88OM+/77MSEGGKIIYYYZw0l4ZtXEr5FJeELK3HfLon79knclyFxb57seAnZ8daoCIl589WYN1ONefarMc9uNeYJV7c9i9Vtz7wgaRR4UlpQklJQSfjSSsJHlIQPNMV9QJryAtl5QzEvVDV5TrXdJlLZ8qQrWzPBytbMgiDdMtSkdEVJSnElKWWVpARN6L2DD5Ut1MypNmeylc2ZeGVz5sp4Qk9JbjUpLalJ6UCD3tBg4LfroftAfuhekh+63eMA3q+mpIialIjaCn548EE+FZGj7ogcdfvtCN6ppqSwmpJqCH4E4YMcbaomR11hOepy2gV+QE1JWTVVBz/i8EGOujSVH7iy5QeugIXBz86pKempBt568Fv1tLzhmrMafPzWExvAh/KGJlLemA5YBX68Cd4e8KG8Ma2p9MV0fHTBfznrV1OzaRvDbyhd+mLaP2rw59XUbGYM4Ne1Pp0prV+eHxX4C2pqNj9G8KG0fhmVL61fXhgF+MUxhN9QsRgZkgl02smPMXwoRjTli5EBT0f0hpsR8Bu6lCnev+Qf5FIzLeA34UPxvqa0WOcPD35D8X7DDwj4uvDhZE1ToF/w52y2vdAP+HCy5iQna865Phhgi421fsOv657zaT+2lAV8Y/AbCvQKvtOi+/nDhI/KFladzl4YEBbwTcOHwqqmcC/OcGsCPhN8KKw6aoVVh5/HgIiAzwy/oQhP6QgR8LngQyHsIIWww3zJC63b6R38HQmU7z4C9fln8Pq3e02pmlZP9WsXvWhVWJPypn7pop9Rd9tEqKrpGyB/cw2K665ewG9oicWA3hRNffU+vP4zBqCUwUqjppRAebkJpc23eeHDcdhxwFIuyA0fv/G1UhasPGrFVyA/usYDH47vXkQZL4OktZrc8O005EdXeeCj4mYMyPJOO1b/5p/1l1CM+lnho7JmSsS5brjanG/DQV5ussKH45CmBSMGBHlXO91uuK+P/gL5RQJKP9weGeH7wffV7cZcWJtmhY8KGulKSfOs87vN/fhh/16aGFnh++s0yrtXWeHDcehC2ogBXJ0puM63KnwjJlR+/IQVPhytXCBGerK4fuHijyu9accK8BvSm46qz0Os8Bua72TAIu/2gp4BOMdayQB8v7oGsMNHLXYyIMy7t6NngFWmn27TUPVZiAc+Sn+LmraCcm2sqWNiACN8OLpzYVfXANqHy7WriRtqrAb8c/cdKDz+WLsW/8X/D/paIwZwwEftdzIgw7ulzGqA3gc+63X9utawAezw4ejO+UwHA7QOdK79fBYDuq29W1/br2uNG7DCAx8O75zP6xtQb//nOkzBPXszHxanAyMDr+vXtcwGmIcPh5+fJ50MqPGeZJk1AOdkIwOv69e1TAawwUfVuhvAcYxo1oBu00Tr6/t1rWkD2OF3NYDwnuHa/i9gb4UHfpcpqB75wnWAbvt7QNMAJvhwGOxwE6Z5O1zVC2YNsNwqSDOAGT4cBs9lOhighR1xlY6wGGCp3wF7KzzwUfudDNjlrdthNcAqv4QrZxlgHD7kg+d2OxkQ5i2awnodO+8F/c8Ac/Ahf/uc/mYczVjjqlgbKwPMw0ctdjJgnrdcUM8Au5wHNA1gg4/q3NJKA+6YazWxVNDOJ2KaAezwSdczYZouyFwoq+x9auszYfn7JVb4qLQBA7RoR+Yq5eq3121dFVH8+gNW+JC/NRU0YsACV4l41AOglGxbF3QUcrDCRxnLlaC5msz1+eofW7asjKu+iPLAzxquDaWhpszNEXLsPaiVXtkK/r8nr+Do/lus8FFxMwZc4e1MqT65bisDcO7ngA+5W1PmUnppoixXW1DlyXWtqtjq3/wewD8w3SFD43y5e7LK2++C8vtW1xvzKHbI4JzPOe0gfNQSiwFuGufbm4a4DTdUHn8I5KcbbT1ZTe3rKVTX83ZVz9KzN7XSrr12Vc4QrvO1pSbfaqcVPsktT7HlUtMsZat0I/JWrPH8wtWDD7nlKbY2VWqAn2YpC/hs8Gu55Sm+JC0aZC3gm4eP4osqoAY4aZC1gG8Ofja3PNWbBHZMERfwTcFH9TY5i6aIC/jG4Pc2sEkzYMM1R1PEBfzO8EluebI/cfcY4S7gd4QPueXJ/sbcY4S7gK8LfzDx9jTCXcBvhz+Y4FZqgJ9GuAv4dfiZ3M3JwT5TAPPzaYT7uMPP525ODudZApifTyPcxxV+MXdzcrjPEMD8fBrhPo7f/NF4LiXm59MI93Ga80frKa2Yn48R7uOw2hn4DdekEXGxzh/ywAh3miJup+0Faz3WECPcMUXcDhtrfdvbGYgR95wBGmRtxf186z7Ms3VgijgGWdMsZSscI4Z7dpgyWkY4/JilTON8Rw0+Vi9EuM9wLWFE2OHGOF9MlB0B+AdYt8NcOmL1gYmyGGqKuZoDhJ/FWk3T5YK2NyN0cQGjHTFdEAPuegifYHME1ucbLhEXY2ICA+4wYw1jvjBpCsOOMG8HI1+w5R9zF6gIdqBjEzT24WIrKHYjYkNc154sMcQQQ4zxHf8BTY35qVmBf9UAAAAASUVORK5CYII=","library":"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","account":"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","search":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAI7klEQVR42u2dy28bVRTGs0j6iNvESewssKDsIhAFEaCswkPdgAR/Q1aReAiWXVCa1C2t0zZp4jQPxy5V+pDaLCALImhRi1UgfVdVCgRo3YRNsaB2mtTxY2YcH3Qmd9IUecYz9ty54/Ec6ShSF7X0+8b33jnn3M9VVXbYYYcdduQLftTVyo+62vlRl48PuMa5gGuKC7giXKApzo00cdxIU44kxw03xTPDTZHMcONUZrhxPDPc6MsMNbZnhhpbbZJqgQfdbXzQ7eVHXWF+1MXxoy4QM+ACbjWbgBv5Xw43QUbMxsc59ERy6cHGcHqwwZsebGizSa8JIejezgfdAT7ojvJBN6xC1w8+pAcxGx7nkYZo+khDIH2kYXtlQg+5nULQvUMIumdE6FIaA//JHHDOpAacO1IDTmclgPcIIXePEHRzwlrw7OBD6nFyKb+zJ+V3eqwI3iGE3D4h5M4heBPCh5R/NXMpf70v5a93WAV+hxByR4XQCniTw4eUv17MZH99NNlf31HG4JtbhJB7UgRffvDX5mSyr76l3ODjU89ZAD4k+8Tkkn11HeUCP7AK3hrwIdlXJ+bS4bqAecEfbfYIoeawheFLGV46XOcxG/xWIdQcqQD4K9lbF1nq3dxqFvhtQqg5XkHwYal3M2Z8qXdzmxngJyoQvpSJRA8jEciyE69g+JDoETOe6DF4OSIbbsSGL+WmSOLQJo+RR82wDX8VPiQOiRm2z/ns4EsZoA2/w4YvCx8eHRSzgxb8FouVF2jAh0cHHdyjg44WCgJYorBGG/5KHnBM0igp2/DVwZeyQy/4Dmb1/NAW4CbeB/7CpyBc8oJwtVv8y5//BDJfvQfp0S1mhY8ZXex2OPQQwGck/MzYVhAue2E5eh3UxHL0GvBTXkgfe8FM8GGxW0yfHj1cQ9qI3KlXIfvbSSglsr+egNTYy2aBD4vdtbnF7lpPKQL0GAFfuLwH9Az+591mgC9lTymjI3SnF0LPwvLcd0Ajsve+hdTwM6zhw6Kvllv01WofeSFzO9Tgc8e3Qu7BbaAZy/9OQ+ro8yzhS7mjGAFmaD75auHnFv+C7N0JEG76QbjSLf7N3pkQ/12VCP9MQ3LoaZbwYcFXO1PMuCC1NV/NspO9HYLMmbcVz/np02+BMB1StRwxhA8L+zdiqh+DJLOaTDbc5blzkDn1uqaXrPSJbZCdPaf4/3I/7WYJHzOgRYAoraOmUgg3B0p6w+Vv+BX//9SXL7GCjxnVMiJO5SVL6ZxfKnzptMNflxdB+OU4K/iwsE/MNjUCeGm94SotO3rWdrKzZ2U/a2n0OVbwMb1qbqWEadR2sLwgF1rX/EIvWamx1+T3gh+7WMGHhX0bwmoE4GgU1uRqO3jaoVHV5G8F83/e39dYwYeHX2zg1NzJolLVlH36Cxw1iy2spU69Kb8MDXhYwJeyVUmAdhr1fCwpy71k0azn5xbm8p+GzrzLCj5mu5IAPhrNFKzn510O7k5QrecLf36d/1t39mNW8DHlS9TkKqjunSxsouQ/evqpNlO4a/2yGzEj+PBw74ZxWQHIPVzd24jYycorwJVuqp0s7tL+/AJM7WcFH3NKSYAIjR5u4W8AnU6W3Dcgc7GLFXx4uHd9REEA8Qa67g107OHm3QPuTFBtIwp/5N8D0mc/YgUf5veuj8sLsHL9X/fpBWygy56CKPZwl2VOQcnT77CCD/N71nNKAuRojI7g9IJcYEmZBvzkyTdkPzPR/xQr+Ji5wgJQmNvB6YW8+8B0iEoDXfZN+P5VlvALCsDRGprC0RHZb8GJbbrCTx57Rf7N+2InS/gFlqAVyxcqE2s4tyPbsZo9p+v0gnBPvhqaGGlhCR/mvQqbMPHboTYuiHM7sqMkN/z6wJ87L/8Z02Os4cO8d11EQQDR7IjarCYOTSnO81z3U4MvFuGCL7KGjzmlJMA47UFZHJpSbKDPnhXr+VrXfKVlR9zsZ783A3yIe9eNKwngM2JKGacUCk633QqKJeVCR025007eDTj8OWv4EN+9Tr4YRzzWqI+I48QaDk2pmgtamBOrmlhWwNoO/sU3XLmXLNUisIGP2a4kQKtR8/k4sYZDUyxCFIENfEzlK63E4M6QyxE4saZmOaIlAgP4XMGeMHEXNPRmCg5N6Rm44aqJ9A87jYSPGVYhgGjtaPi1IByawrmdksbSp8dWj5r4hGsSgT58iHfVeNUI0MbyThbO7WDHCqcXVI2h378qlhfyveFqEoE+fEx1vhLEV5P5hTicXsAGOvZwURTsZGEzBev5WFJWU9XUJgJV+FHVs6HE1LRcbiMWLC+oFSF1YSct+JgBLQJstwp86aiJT7hmEfSDD7GuGm0uvcRR1hLwpVOOJhH0hT+j+YYMsfO1DPziRNAFPuaOYgRwEjtfy8CXTjrqRfhMD/hcrLOmOF9q4qVsKfjSUROfcDWR/ObDUuBDrLOmuGuqRAAP8VK2FHxpk1UjQvbB76XAz8U6a0pz0iJG1paDr0WEIuFjlmZVQARwECNry8GXjppKIojfgOLgR2OdNfo4sKOLuFXhS0dN3HDz7wEfFAMfU1/nLOIibkn40lETN1x84qUnvwT4+ho2iQL01bcQF3FLwi/xqLkWPhfrrKZjd48W7jZ8RfgQ66yma3OPFu42fFn4xtjbEwt3G/6T8I0xbiUCeIiFuw1/BX4ktqva2N8UQP98YuFe6fDjsV3VbH5LAP3ziYV7pcJPxHZVs/0NAfTPJxbulfjkm+N3KdE/n1i4V9Kab65faUX/fLRwr4TTjuEbrkYhAvY5n3GghTtxEbdSeaG8ftYQLdzRRdwC8Cep1XYMEeKAo4MYWZcb/KjuJWVWgS7iaGRNvJTNDh/biD7dminmEqLWg17KxM7XbPBxeqGn5B5uWQjhq3WinS86ypoA/gzO7RQ9OlLugY6yaGqKvpoGwo/irKbmcUHLi7FvYxtaO6K7IBrc6XkzBS9H4Hy+6hFxO6qq0OAOPdbQ5gudptDsCP120PIFr/yj7wJJDm+g4yVovIeLV0HxNiJeiCt4J8sOO+ywo3LjPy92GtozoANQAAAAAElFTkSuQmCC","copy":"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"};

  var BRAND = '#FF9000';
  var BRAND_DARK = '#1A1A1A';
  var IDLE = '#0A777785';
  var SEARCH_BG = '#FFF4E5';
  var RIGHT = 'hiker://images/icon_right5';

  var DEFAULT_BASE = 'https://cn.pornhub.com';
  var BASE_PRESETS = [
    ['中文站 (cn.pornhub.com)', 'https://cn.pornhub.com'],
    ['国际站 (www.pornhub.com)', 'https://www.pornhub.com'],
    ['日文站 (jp.pornhub.com)', 'https://jp.pornhub.com']
  ];

  // Preserved storage keys for 100% upgrade compatibility with 0.1.x - 0.3.0-test.2
  var KEYS = {
    base: 'ph_base_v1',
    authCookie: 'ph_auth_cookie_v1',
    authEnabled: 'ph_auth_enabled_v1',
    authSession: 'ph_auth_session_fp_v4',
    accountName: 'ph_account_name_v1',
    accountAvatar: 'ph_account_avatar_v3',
    accountSource: 'ph_account_identity_source_v3',
    verifiedSession: 'ph_account_verified_session_v1',
    manualBound: 'ph_account_manual_binding_v1',
    verifiedBase: 'ph_account_verified_base_v1',
    favVideo: 'ph_local_favorites_v1',
    favPerson: 'ph_local_profiles_v4',
    favPlaylist: 'ph_local_playlists_v4',
    favCategory: 'ph_local_categories_v1',
    favGroups: 'ph_fav_groups_v1',
    history: 'ph_local_history_v1',
    searchHistory: 'ph_search_history_v1',
    prefQuality: 'ph_pref_quality_v1',
    coverLayout: 'ph_cover_layout_v1',
    catZh: 'ph_category_zh_v5'
  };

  var PAGED_PATHS = {
    pornhubCategory: 1,
    pornhubCreators: 1,
    pornhubCreator: 1,
    pornhubShorts: 1,
    pornhubPlaylists: 1,
    pornhubPlaylist: 1,
    pornhubGifs: 1,
    pornhubSearch: 1,
    pornhubAccountList: 1,
    pornhubComments: 1
  };

  var ZH_CATS = {
    '18-25':'18-25岁','180-1':'180°','2d':'2D','360-1':'360°','3d':'3D','60fps-1':'60帧','ai':'AI生成','ai-gay':'AI男同','ai-straight':'AI异性恋',
    'amateur':'业余自拍','amateur-gay':'业余男同','amateur-lesbian':'业余女同','anal':'肛交','anal-lesbian':'女同肛交','arab':'阿拉伯','asian':'亚洲','asian-gay':'亚洲男同','asian-lesbian':'亚洲女同',
    'babe':'美女','babysitter-18':'保姆','bareback-gay':'无套男同','bbw':'丰腴','bbw-lesbian':'丰腴女同','bear-gay':'熊系男同','behind-the-scenes':'幕后花絮','big-ass':'丰臀','big-ass-lesbian':'丰臀女同',
    'big-dick':'巨物','big-dick-gay':'巨物男同','big-tits':'丰满','big-tits-lesbian':'丰满女同','bisexual-male':'双性恋男性','black':'黑人','black-gay':'黑人男同','blonde':'金发','blonde-lesbian':'金发女同',
    'blowjob':'口交','blowjob-gay':'男同口交','bondage':'捆绑','brazilian':'巴西','brazilian-lesbian':'巴西女同','british':'英国','brunette':'棕发','bukkake':'多人颜射','butch-lesbian':'中性女同','cartoon':'卡通',
    'cartoon-gay':'男同卡通','cartoon-lesbian':'女同卡通','celebrity':'名人','chinese':'华人','college':'大学生','compilation':'合集','cosplay':'角色扮演','creampie':'内射','cuckold':'绿帽','cumshot':'射精','double-penetration':'双插',
    'ebony':'黑人女性','european':'欧洲','exclusive':'独家','female-orgasm':'女性高潮','fetish':'恋物','fingering':'指交','fisting':'拳交','french':'法国','funny':'搞笑','gangbang':'多人群交','german':'德国','handjob':'手交',
    'hardcore':'硬核','hd-porn':'高清','hentai':'成人动漫','indian':'印度','interracial':'跨种族','italian':'意大利','japanese':'日本','korean':'韩国','latina':'拉丁裔','lesbian':'女同','massage':'按摩','masturbation':'自慰',
    'mature':'熟女','milf':'熟女人妻','mom':'妈妈系','muscular-men':'肌肉男','old-young':'老少配','orgy':'群交','party':'派对','pissing':'排尿','pov':'第一视角','public':'公共场所','red-head':'红发','role-play':'角色扮演','rough-sex':'狂野',
    'russian':'俄罗斯','school':'校园','small-tits':'小胸','solo-female':'女性单人','solo-male':'男性单人','squirt':'潮吹','squirting':'潮吹','step-fantasy':'家庭幻想','teen':'青春','threesome':'三人','toys':'情趣玩具','transgender':'跨性别',
    'verified-amateurs':'认证业余','verified-models':'认证模特','vintage':'复古','vr':'VR虚拟','webcam':'网络直播','young-and-old':'老少配'
  };

  /* ---------------- Icons & Core Utilities ---------------- */
  var _iconCache = {};
  function localIcon(name){
    name = String(name || 'logo');
    if(_iconCache[name]) return _iconCache[name];
    var b64 = ICON_B64[name] || ICON_B64.logo;
    var hikerPath = DIR + '/icons/' + name + '.png';
    try{
      if(typeof getPath === 'function' && typeof Packages !== 'undefined' && Packages.java && Packages.android){
        var realPath = String(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new Packages.java.io.File(realPath);
          if(!f.exists() || Number(f.length()) < 100){
            var parent = f.getParentFile();
            if(parent && !parent.exists()) parent.mkdirs();
            var bytes = Packages.android.util.Base64.decode(b64, 0);
            var fos = new Packages.java.io.FileOutputStream(f);
            try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(_c){} }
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

  function s(v){ return v === undefined || v === null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function clean(v){ return trim(s(v).replace(/\s+/g, ' ')); }
  function now(){ return new Date().getTime(); }
  function isArr(v){ return Object.prototype.toString.call(v) === '[object Array]'; }
  function hash(str){
    str = s(str);
    var h = 2166136261, i;
    for(i = 0; i < str.length; i++){
      h ^= str.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return (h >>> 0).toString(36);
  }
  var HTML_ENTITIES = {
    amp:'&', lt:'<', gt:'>', quot:'"', apos:"'", nbsp:' ',
    aacute:'á', Aacute:'Á', eacute:'é', Eacute:'É', iacute:'í', Iacute:'Í', oacute:'ó', Oacute:'Ó', uacute:'ú', Uacute:'Ú',
    agrave:'à', Agrave:'À', egrave:'è', Egrave:'È', igrave:'ì', Igrave:'Ì', ograve:'ò', Ograve:'Ò', ugrave:'ù', Ugrave:'Ù',
    acirc:'â', Acirc:'Â', ecirc:'ê', Ecirc:'Ê', icirc:'î', Icirc:'Î', ocirc:'ô', Ocirc:'Ô', ucirc:'û', Ucirc:'Û',
    auml:'ä', Auml:'Ä', euml:'ë', Euml:'Ë', iuml:'ï', Iuml:'Ï', ouml:'ö', Ouml:'Ö', uuml:'ü', Uuml:'Ü',
    atilde:'ã', Atilde:'Ã', otilde:'õ', Otilde:'Õ', ntilde:'ñ', Ntilde:'Ñ', ccedil:'ç', Ccedil:'Ç',
    yacute:'ý', Yacute:'Ý', yuml:'ÿ', szlig:'ß', iquest:'¿', iexcl:'¡', laquo:'«', raquo:'»',
    hellip:'…', mdash:'—', ndash:'–', lsquo:'‘', rsquo:'’', ldquo:'“', rdquo:'”',
    bull:'•', middot:'·', times:'×', copy:'©', reg:'®', trade:'™'
  };
  function decodeHtml(str){
    var x = s(str);
    if(!x) return '';
    return x
      .replace(/&#x([0-9a-fA-F]+);/g, function(_, h){ try{ return String.fromCharCode(parseInt(h, 16)); }catch(e){ return _; } })
      .replace(/&#(\d+);/g, function(_, d){ try{ return String.fromCharCode(parseInt(d, 10)); }catch(e){ return _; } })
      .replace(/&([a-zA-Z]+);/g, function(m, name){ return Object.prototype.hasOwnProperty.call(HTML_ENTITIES, name) ? HTML_ENTITIES[name] : m; });
  }
  function zhPersonType(tp){
    tp = clean(tp).toLowerCase();
    if(tp === 'pornstar') return '演员';
    if(tp === 'model') return '模特';
    if(tp === 'channel') return '频道';
    if(tp === 'user') return '用户';
    return '创作者';
  }
  function isSeoBoilerplate(t){
    var x = clean(t);
    if(!x) return true;
    return /上\s*Pornhub\.com\s*观看|我们是全球最好的色情网站|的色情片和官方主页[，,\s]*就在\s*Pornhub|Pornhub是您最值得信赖|Watch\s+.+\s+on\s+Pornhub|Browse\s+.+\s+porn videos on Pornhub|Discover the growing collection of high quality|Pornhub\.comで|Check out the latest .+ porn videos/i.test(x);
  }
  function stripTags(str){ return clean(decodeHtml(s(str).replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '))); }
  function safeDecode(v){ try{ return decodeURIComponent(s(v)); }catch(e){ return s(v); } }
  function enc(v){ return encodeURIComponent(s(v)); }

  function attr(tag, name){
    var re = new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s"\'>]+))', 'i');
    var m = s(tag).match(re);
    return m ? decodeHtml(m[1] !== undefined ? m[1] : (m[2] !== undefined ? m[2] : m[3])) : '';
  }
  function meta(html, key){
    var re = new RegExp('<meta\\b[^>]*(?:property|name)=["\']' + key.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '["\'][^>]*content=["\']([^"\']*)["\']', 'i');
    var m = s(html).match(re);
    if(m) return clean(decodeHtml(m[1]));
    re = new RegExp('<meta\\b[^>]*content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']' + key.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '["\']', 'i');
    m = s(html).match(re);
    return m ? clean(decodeHtml(m[1])) : '';
  }
  function isRealImg(u){
    u = trim(s(u));
    if(!u) return false;
    if(/^data:/i.test(u)) return false;
    if(/(?:^|\/)(?:default|placeholder|blank|loading|pixel|spacer|1x1)(?:[._-]|$)/i.test(u)) return false;
    return true;
  }
  function base(){
    try{
      var b = trim(getItem(KEYS.base, DEFAULT_BASE));
      if(!/^https?:\/\//i.test(b)) b = DEFAULT_BASE;
      return b.replace(/\/+$/, '');
    }catch(e){ return DEFAULT_BASE; }
  }
  function originOf(u){
    var m = s(u).match(/^(https?:\/\/[^\/]+)/i);
    return m ? m[1] : base();
  }
  function absUrl(u, ref){
    u = decodeHtml(trim(s(u).replace(/\\\//g, '/')));
    if(!u || /^(?:javascript:|mailto:|#|data:)/i.test(u)) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^\/\//.test(u)) return 'https:' + u;
    var root = originOf(ref || base());
    if(u.charAt(0) === '/') return root + u;
    return root + '/' + u.replace(/^\.?\//, '');
  }
  function imgWithRef(u, ref){
    u = absUrl(u, ref || base());
    if(!isRealImg(u)) return '';
    if(u.indexOf('@Referer=') >= 0) return u;
    return u + '@Referer=' + originOf(ref || base()) + '/';
  }
  function pickImg(htmlChunk, ref){
    var x = s(htmlChunk);
    var attrs = ['data-mediumthumb', 'data-thumb_url', 'data-image', 'data-src', 'data-original', 'data-lazy-src', 'data-poster', 'poster', 'src'];
    var i, re, m, cand;
    for(i = 0; i < attrs.length; i++){
      re = new RegExp('\\b' + attrs[i] + '\\s*=\\s*["\']([^"\']+)["\']', 'ig');
      while((m = re.exec(x))){
        cand = absUrl(m[1], ref);
        if(isRealImg(cand)) return cand;
      }
    }
    var bg = x.match(/background-image\s*:\s*url\(["']?([^"')]+)["']?\)/i);
    if(bg){
      cand = absUrl(bg[1], ref);
      if(isRealImg(cand)) return cand;
    }
    return '';
  }
  function queryPage(url, p){
    p = parseInt(p, 10) || 1;
    url = s(url);
    if(p <= 1) return url;
    if(/[?&]page=\d+/i.test(url)) return url.replace(/([?&]page=)\d+/i, '$1' + p);
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'page=' + p;
  }
  function setQueryParam(url, k, v){
    url = s(url);
    var re = new RegExp('([?&])' + k.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '=[^&#]*');
    if(v === '' || v === null || v === undefined){
      return url.replace(re, function(_, sep){ return sep === '?' ? '?' : ''; }).replace(/\?&/, '?').replace(/\?$/, '');
    }
    if(re.test(url)) return url.replace(re, '$1' + k + '=' + enc(v));
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + k + '=' + enc(v);
  }
  function uniqBy(arr, fn){
    var out = [], seen = {}, i, k;
    for(i = 0; i < arr.length; i++){
      k = fn(arr[i]);
      if(!k || seen[k]) continue;
      seen[k] = 1;
      out.push(arr[i]);
    }
    return out;
  }
  function decodeParamVal(v){
    var x = s(v);
    if(!x) return '';
    if(/%[0-9A-Fa-f]{2}/.test(x)){
      x = safeDecode(x.replace(/\+/g, ' '));
      if(/^https?%3A%2F%2F/i.test(x) || /%[0-9A-Fa-f]{2}/.test(x) && /^https?%3A/i.test(x)){
        x = safeDecode(x);
      }
    }
    return x;
  }
  function param(name, def){
    try{
      if(typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS[name] !== undefined && MY_PARAMS[name] !== null && s(MY_PARAMS[name]) !== ''){
        var mv = s(MY_PARAMS[name]);
        return /%[0-9A-Fa-f]{2}/.test(mv) ? decodeParamVal(mv) : mv;
      }
    }catch(e){}
    try{
      if(typeof getParam === 'function'){
        var v = getParam(name, '');
        if(v !== undefined && v !== null && s(v) !== '') return decodeParamVal(v);
      }
    }catch(e){}
    var u = s(typeof MY_URL === 'undefined' ? '' : MY_URL);
    var re = new RegExp('[?&]' + name.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '=([^&#]*)');
    var m = u.match(re);
    return m ? decodeParamVal(m[1]) : (def === undefined ? '' : s(def));
  }
  function pageNo(){
    try{ return parseInt(typeof MY_PAGE !== 'undefined' ? MY_PAGE : 1, 10) || 1; }catch(e){ return 1; }
  }
  function pageUrl(path, params){
    var a = [];
    if(PAGED_PATHS[path]) a.push('page=fypage');
    a.push('rule=', 'simple=true');
    params = params || {};
    for(var k in params){
      if(Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null && s(params[k]) !== ''){
        a.push(enc(k) + '=' + enc(s(params[k])));
      }
    }
    return 'hiker://page/' + path + '?' + a.join('&');
  }
  function allAnchors(html, ref){
    var x = s(html), re = /<a\b([^>]*)>([\s\S]*?)<\/a>/ig, m, out = [];
    while((m = re.exec(x))){
      var attrs = m[1] || '', inner = m[2] || '';
      var href = absUrl(attr('<a ' + attrs + '>', 'href'), ref);
      if(!href) continue;
      out.push({
        href: href,
        raw: m[0],
        index: m.index,
        title: attr('<a ' + attrs + '>', 'title') || attr('<a ' + attrs + '>', 'aria-label') || attr('<a ' + attrs + '>', 'data-title'),
        text: stripTags(inner),
        img: pickImg(inner, ref)
      });
    }
    return out;
  }
  function sliceCtx(str, idx, back, fwd){
    return s(str).slice(Math.max(0, idx - back), Math.min(s(str).length, idx + fwd));
  }
  function extractBracketArray(html, key){
    var x = s(html), p = x.indexOf(key);
    if(p < 0) return '';
    var i = x.indexOf('[', p);
    if(i < 0) return '';
    var j, depth = 0, q = '', esc = false, ch;
    for(j = i; j < x.length; j++){
      ch = x.charAt(j);
      if(q){
        if(esc) esc = false;
        else if(ch === '\\') esc = true;
        else if(ch === q) q = '';
        continue;
      }
      if(ch === '"' || ch === "'"){ q = ch; continue; }
      if(ch === '[') depth++;
      else if(ch === ']'){
        depth--;
        if(depth === 0) return x.slice(i, j + 1);
      }
    }
    return '';
  }

  /* ---------------- Local Store (100% legacy key compatible) ---------------- */
  var Store = {
    read: function(key, def){
      try{
        var raw = getItem(key, '');
        if(!raw) return def;
        return JSON.parse(raw);
      }catch(e){ return def; }
    },
    write: function(key, val){
      try{ setItem(key, JSON.stringify(val)); return true; }catch(e){ return false; }
    },
    list: function(key){
      var a = this.read(key, []);
      return isArr(a) ? a : [];
    },
    putList: function(key, arr, max){
      arr = (arr || []).slice(0, max || 120);
      if(this.write(key, arr)) return true;
      return this.write(key, arr.slice(0, 40));
    },
    has: function(key, url){
      var a = this.list(key), i;
      for(i = 0; i < a.length; i++) if(a[i] && a[i].url === url) return true;
      return false;
    },
    toggle: function(key, item, max){
      item = item || {};
      if(!item.url) return false;
      var a = this.list(key), out = [], found = false, i;
      for(i = 0; i < a.length; i++){
        if(a[i] && a[i].url === item.url){ found = true; continue; }
        out.push(a[i]);
      }
      if(!found) out.unshift(item);
      this.putList(key, out, max || 120);
      return !found;
    },
    remove: function(key, url){
      var a = this.list(key), out = [], i;
      for(i = 0; i < a.length; i++) if(a[i] && a[i].url !== url) out.push(a[i]);
      this.putList(key, out, 120);
    },
    addRecent: function(key, item, max){
      item = item || {};
      if(!item.url) return;
      var a = this.list(key), out = [item], i;
      for(i = 0; i < a.length; i++) if(a[i] && a[i].url !== item.url) out.push(a[i]);
      this.putList(key, out, max || 100);
    },
    searchHist: function(){ return this.list(KEYS.searchHistory); },
    pushSearch: function(q){
      q = clean(q);
      if(!q) return;
      var a = this.searchHist(), out = [q], i;
      for(i = 0; i < a.length; i++) if(a[i] !== q) out.push(a[i]);
      this.putList(KEYS.searchHistory, out, 16);
    },
    clearSearch: function(){ this.putList(KEYS.searchHistory, [], 16); }
  };

  /* ---------------- Categorized Favorites & Custom Folders ---------------- */
  var DEFAULT_GROUP = '默认收藏';
  function favKeyOf(kind){
    if(kind === 'person') return KEYS.favPerson;
    if(kind === 'collection') return KEYS.favPlaylist;
    if(kind === 'category') return KEYS.favCategory;
    return KEYS.favVideo;
  }
  function readAllFavGroups(){
    var o = Store.read(KEYS.favGroups, {});
    return (o && typeof o === 'object' && !isArr(o)) ? o : {};
  }
  function getFavGroups(kind){
    var o = readAllFavGroups();
    var arr = isArr(o[kind]) ? o[kind] : [];
    var out = [DEFAULT_GROUP], seen = {}, i, nm;
    seen[DEFAULT_GROUP] = 1;
    for(i = 0; i < arr.length; i++){
      nm = clean(arr[i]);
      if(nm && !seen[nm] && nm !== '全部'){ seen[nm] = 1; out.push(nm); }
    }
    return out;
  }
  function saveFavGroups(kind, arr){
    var o = readAllFavGroups();
    var cleanArr = [], seen = {}, i, nm;
    seen[DEFAULT_GROUP] = 1;
    for(i = 0; i < (arr || []).length; i++){
      nm = clean(arr[i]);
      if(nm && !seen[nm] && nm !== '全部'){ seen[nm] = 1; cleanArr.push(nm); }
    }
    o[kind] = cleanArr;
    Store.write(KEYS.favGroups, o);
    return getFavGroups(kind);
  }
  function addFavGroup(kind, name){
    name = clean(name);
    if(!name || name === DEFAULT_GROUP || name === '全部' || name.length > 24) return { ok: false, message: '分组名无效（1-24字，不能叫全部/默认收藏）' };
    var gs = getFavGroups(kind);
    if(gs.indexOf(name) >= 0) return { ok: false, message: '分组已存在' };
    gs.push(name);
    saveFavGroups(kind, gs);
    return { ok: true, name: name, message: '已新建分组：' + name };
  }
  function renameFavGroup(kind, oldName, newName){
    oldName = clean(oldName); newName = clean(newName);
    if(!oldName || oldName === DEFAULT_GROUP) return { ok: false, message: '默认分组不可重命名' };
    if(!newName || newName === DEFAULT_GROUP || newName === '全部' || newName.length > 24) return { ok: false, message: '新分组名无效' };
    var gs = getFavGroups(kind);
    if(gs.indexOf(newName) >= 0) return { ok: false, message: '目标分组名已存在' };
    var idx = gs.indexOf(oldName);
    if(idx < 0) return { ok: false, message: '原分组不存在' };
    gs[idx] = newName;
    saveFavGroups(kind, gs);
    var k = favKeyOf(kind), list = Store.list(k), i;
    for(i = 0; i < list.length; i++){
      if(list[i] && list[i].group === oldName) list[i].group = newName;
    }
    Store.putList(k, list, 120);
    return { ok: true, name: newName, message: '已重命名为：' + newName };
  }
  function deleteFavGroup(kind, name){
    name = clean(name);
    if(!name || name === DEFAULT_GROUP) return { ok: false, message: '默认分组不可删除' };
    var gs = getFavGroups(kind).filter(function(x){ return x !== name; });
    saveFavGroups(kind, gs);
    var k = favKeyOf(kind), list = Store.list(k), i, moved = 0;
    for(i = 0; i < list.length; i++){
      if(list[i] && list[i].group === name){ list[i].group = DEFAULT_GROUP; moved++; }
    }
    Store.putList(k, list, 120);
    return { ok: true, moved: moved, message: '已删除分组，' + moved + ' 项已归回默认收藏' };
  }
  function saveLocalFav(kind, item, groupName){
    item = item || {};
    if(!item.url) return false;
    var k = favKeyOf(kind), g = clean(groupName) || DEFAULT_GROUP;
    var list = Store.list(k), out = [], copy = {}, p;
    for(p in item) if(Object.prototype.hasOwnProperty.call(item, p)) copy[p] = item[p];
    copy.group = g;
    if(!copy.time) copy.time = now();
    out.push(copy);
    for(var i = 0; i < list.length; i++){
      if(list[i] && list[i].url === copy.url) continue;
      out.push(list[i]);
    }
    return Store.putList(k, out, 120);
  }
  function moveLocalFav(kind, url, targetGroup){
    var k = favKeyOf(kind), g = clean(targetGroup) || DEFAULT_GROUP;
    var list = Store.list(k), found = false, i;
    for(i = 0; i < list.length; i++){
      if(list[i] && list[i].url === url){ list[i].group = g; found = true; break; }
    }
    if(found) Store.putList(k, list, 120);
    return found;
  }
  function toggleLocalFav(kind, item, groupName){
    item = item || {};
    if(!item.url) return false;
    var k = favKeyOf(kind);
    if(groupName){
      saveLocalFav(kind, item, groupName);
      return true;
    }
    if(Store.has(k, item.url)){
      Store.remove(k, item.url);
      return false;
    }
    saveLocalFav(kind, item, DEFAULT_GROUP);
    return true;
  }
  function favGroupOf(kind, url){
    var list = Store.list(favKeyOf(kind)), i;
    for(i = 0; i < list.length; i++) if(list[i] && list[i].url === url) return clean(list[i].group) || DEFAULT_GROUP;
    return '';
  }

  /* ---------------- Preferences ---------------- */
  function prefQuality(){ return clean(getItem(KEYS.prefQuality, 'auto')) || 'auto'; }
  function coverLayout(){
    var v = clean(getItem(KEYS.coverLayout, 'movie_2'));
    return (v === 'movie_3' || v === 'movie_1_left_pic') ? v : 'movie_2';
  }

  /* ---------------- Safe X5 Session (Zero Blind Account Guessing) ---------------- */
  function isSafeUsername(v){
    v = clean(v);
    return !!v && v.length >= 2 && v.length <= 80 && !/^(login|logout|signup|register|users?|account|profile|settings|home)$/i.test(v) && !/^\d+$/.test(v);
  }
  function rawLiveCookie(){
    var b = base(), urls = [b + '/user/security', b + '/login', b + '/', b], best = '', i, x;
    for(i = 0; i < urls.length; i++){
      try{ x = clean(getCookie(urls[i])); }catch(e){ x = ''; }
      if(x && x.length > best.length) best = x;
    }
    return best;
  }
  function authEnabled(){ return getItem(KEYS.authEnabled, '0') === '1'; }
  function savedCookie(){ return authEnabled() ? clean(getItem(KEYS.authCookie, '')) : ''; }
  function disableSession(){ setItem(KEYS.verifiedSession, '0'); }
  function activeCookie(){
    if(!authEnabled() || getItem(KEYS.verifiedSession, '0') !== '1') return '';
    if(getItem(KEYS.verifiedBase, '') !== base()) return '';
    var saved = savedCookie(), live = rawLiveCookie();
    if(live && live !== saved){
      setItem(KEYS.authCookie, live);
      setItem(KEYS.authSession, hash(live + '|' + live.length));
      return live;
    }
    return live || saved;
  }
  function accountReady(){ return !!activeCookie(); }
  function accountIdentityReady(){
    return !!activeCookie() && getItem(KEYS.manualBound, '0') === '1' && isSafeUsername(getItem(KEYS.accountName, ''));
  }
  function accountName(){ return accountIdentityReady() ? clean(getItem(KEYS.accountName, '')) : ''; }
  function accountAvatar(){ return accountIdentityReady() ? clean(getItem(KEYS.accountAvatar, '')) : ''; }
  function cookieHeader(auth){
    var baseCk = 'platform=pc; accessAgeDisclaimerPH=1; age_verified=1';
    if(!auth) return baseCk;
    var ck = activeCookie();
    if(!ck) return baseCk;
    var out = ck;
    if(!/platform=/i.test(out)) out += '; platform=pc';
    if(!/accessAgeDisclaimerPH=/i.test(out)) out += '; accessAgeDisclaimerPH=1';
    if(!/age_verified=/i.test(out)) out += '; age_verified=1';
    return out;
  }
  function isBadHtml(body){
    var x = s(body);
    if(!x || x.length < 180) return true;
    return /cf-browser-verification|just a moment\.\.\.|attention required! \| cloudflare|access denied.*cloudflare/i.test(x);
  }
  function detectAccountName(html){
    var x = s(html), m;
    var pats = [
      /class=["'][^"']*profileUserName[^"']*["'][^>]*>([^<]{2,64})</i,
      /id=["']topRightProfileMenu["'][\s\S]{0,1200}?href=["']\/users\/([^"'\/?#]+)["']/i,
      /data-(?:username|user-name)=["']([^"']{2,64})["']/i,
      /"username"\s*:\s*"([^"]{2,64})"/i
    ];
    for(var i = 0; i < pats.length; i++){
      m = x.match(pats[i]);
      if(m && m[1]){
        var nm = clean(decodeHtml(safeDecode(m[1])));
        if(isSafeUsername(nm)) return nm;
      }
    }
    return '';
  }
  function isLoggedInSecurityHtml(html){
    var x = s(html);
    if(isBadHtml(x)) return false;
    var loginForm = /\/front\/authenticate|js-loginForm|<form\b[^>]*(?:login|signin)|name=["'](?:password|passwd)["']/i.test(x);
    if(loginForm) return false;
    return /\/user\/logout|logout|log\s*out|退出|登出|安全设置|two-factor|account\s*security/i.test(x);
  }
  function saveWebLogin(cookieStr, detectedName, baseUrl){
    var ck = clean(cookieStr);
    if(!ck) return { ok: false, identity: false, name: '', message: '未读取到有效 Cookie' };
    var targetBase = clean(baseUrl || base()).replace(/\/+$/, '') || base();
    setItem(KEYS.authCookie, ck);
    setItem(KEYS.authEnabled, '1');
    setItem(KEYS.authSession, hash(ck + '|' + ck.length));
    setItem(KEYS.verifiedBase, targetBase);
    setItem(KEYS.verifiedSession, '1');
    var nm = clean(detectedName);
    if(isSafeUsername(nm)){
      setItem(KEYS.accountName, nm);
      setItem(KEYS.accountSource, 'auto');
      setItem(KEYS.manualBound, '1');
    }
    var idOk = accountIdentityReady();
    return {
      ok: true,
      identity: idOk,
      name: idOk ? accountName() : '',
      message: idOk ? ('已登录并同步：' + accountName()) : '会话已同步，请在账号页绑定用户名以解锁私有收藏与订阅'
    };
  }
  function syncWebCookie(manualCookie){
    var ck = clean(manualCookie) || rawLiveCookie() || savedCookie();
    if(!ck){
      disableSession();
      return { ok: false, identity: false, message: '未读取到登录 Cookie，请先完成网页登录或手动粘贴 Cookie' };
    }
    var reqCk = ck;
    if(!/platform=/i.test(reqCk)) reqCk += '; platform=pc';
    if(!/accessAgeDisclaimerPH=/i.test(reqCk)) reqCk += '; accessAgeDisclaimerPH=1';
    if(!/age_verified=/i.test(reqCk)) reqCk += '; age_verified=1';
    var sec = '';
    try{
      sec = s(fetch(base() + '/user/security', {
        timeout: 12000,
        headers: { 'User-Agent': UA, 'Referer': base() + '/user/security', 'Cookie': reqCk, 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' }
      }));
    }catch(e){}
    if(isLoggedInSecurityHtml(sec)){
      return saveWebLogin(ck, detectAccountName(sec), base());
    }
    var loginForm = /\/front\/authenticate|js-loginForm|<form\b[^>]*(?:login|signin)|name=["'](?:password|passwd)["']/i.test(sec);
    if(loginForm){
      disableSession();
      return { ok: false, identity: false, message: '官网仍处于未登录状态，请在官方页面完成登录后再同步' };
    }
    if(clean(manualCookie) && /(?:^|;\s*)(?:ss|il|remember|session)[a-z0-9_]*=/i.test(ck) && !isBadHtml(sec)){
      return saveWebLogin(ck, detectAccountName(sec), base());
    }
    return { ok: false, identity: false, message: '无法确认登录状态，请核对官方登录或网络后重试' };
  }
  function webViewLoginRule(){
    var loginUrl = base() + '/login';
    var originUrl = originOf(loginUrl);
    return $(loginUrl).rule(function(url, orig){
      setPageTitle('登录 Pornhub');
      var d = [];
      d.push({
        col_type: 'x5_webview_single',
        url: url,
        desc: 'list&&screen',
        extra: {
          showProgress: true,
          js: $.toString(function(u, o){
            function pickCookie(){
              var best = '', list = [];
              try{ list.push(String(fba.getCookie(u) || '')); }catch(e){}
              try{ list.push(String(fba.getCookie(o + '/') || '')); }catch(e){}
              try{ list.push(String(fba.getCookie(o + '/user/security') || '')); }catch(e){}
              try{ list.push(String(document.cookie || '')); }catch(e){}
              for(var i = 0; i < list.length; i++){
                var c = list[i].replace(/^\s+|\s+$/g, '');
                if(c.length > best.length) best = c;
              }
              return best;
            }
            function pickUser(){
              try{
                var el = document.querySelector('.profileUserName, #topRightProfileMenu a[href*="/users/"]');
                if(el && el.textContent) return String(el.textContent).replace(/^\s+|\s+$/g, '');
              }catch(e){}
              return '';
            }
            function poll(){
              try{
                var hasForm = !!document.querySelector('form.js-loginForm, form[action*="authenticate"]');
                var loggedEl = !!document.querySelector('a[href*="/user/logout"], a[href*="/logout"], #topRightProfileMenu, .profileUserName');
                var body = String(document.documentElement ? document.documentElement.innerHTML : '');
                if(!hasForm && (loggedEl || /\/user\/logout/i.test(body))){
                  var co = pickCookie();
                  if(co){
                    var uname = pickUser();
                    fba.parseLazyRule($$$().lazyRule(function(ck, nm, org){
                      try{
                        var r = $.require('pornhub').saveWebLogin(ck, nm, org);
                        if(typeof toast === 'function') toast(r.message);
                      }catch(e){
                        if(typeof toast === 'function') toast('保存登录态失败：' + String(e && e.message || e));
                      }
                      back(true);
                    }, co, uname, o));
                    return;
                  }
                }
              }catch(e){}
              setTimeout(poll, 700);
            }
            poll();
          }, url, originUrl)
        }
      });
      setResult(d);
    }, loginUrl, originUrl);
  }
  function setAccountName(name){
    name = clean(name);
    if(!isSafeUsername(name) || !activeCookie()) return '';
    setItem(KEYS.manualBound, '0');
    setItem(KEYS.accountName, name);
    setItem(KEYS.accountAvatar, '');
    setItem(KEYS.accountSource, 'manual');
    if(!activeCookie()) return '';
    setItem(KEYS.manualBound, '1');
    return name;
  }
  function logoutLocal(){
    disableSession();
    setItem(KEYS.manualBound, '0');
    setItem(KEYS.authEnabled, '0');
    setItem(KEYS.authCookie, '');
    setItem(KEYS.authSession, '');
    setItem(KEYS.verifiedBase, '');
    return true;
  }

  /* ---------------- HTTP Layer ---------------- */
  var _memCache = {};
  function makeHeaders(ref, auth, accept){
    return {
      'User-Agent': UA,
      'Referer': ref || (base() + '/'),
      'Origin': originOf(ref || base()),
      'Accept': accept || 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
      'Cookie': cookieHeader(!!auth)
    };
  }
  function fetchHtml(url, opt){
    opt = opt || {};
    var auth = !!opt.auth;
    var ttl = opt.ttl === undefined ? 120000 : opt.ttl;
    var key = (auth ? ('a:' + (getItem(KEYS.authSession, '') || '0') + ':') : 'p:') + url;
    var cached = _memCache[key];
    if(!opt.force && cached && now() - cached.t < ttl && cached.body){
      return { ok: true, body: cached.body, url: url, source: 'mem', error: '' };
    }
    var body = '', err = '';
    try{
      body = s(fetch(url, { timeout: opt.timeout || 15000, headers: makeHeaders(opt.ref || url, auth, opt.accept) }));
    }catch(e){ err = s(e && e.message || e); }
    var ok = opt.raw ? !!body : !isBadHtml(body);
    if(ok){
      if(body.length < 1800000) _memCache[key] = { t: now(), body: body };
      return { ok: true, body: body, url: url, source: 'net', error: '' };
    }
    if(cached && cached.body) return { ok: true, body: cached.body, url: url, source: 'stale', error: err };
    return { ok: false, body: body, url: url, source: 'net', error: err || '页面返回异常或需要验证' };
  }
  function postForm(url, data, opt){
    opt = opt || {};
    var pairs = [], k;
    for(k in data) if(Object.prototype.hasOwnProperty.call(data, k)) pairs.push(enc(k) + '=' + enc(data[k]));
    var h = makeHeaders(opt.ref || url, !!opt.auth, 'application/json,text/plain,*/*');
    h['X-Requested-With'] = 'XMLHttpRequest';
    h['Content-Type'] = 'application/x-www-form-urlencoded; charset=UTF-8';
    try{
      var body = s(fetch(url, { method: 'POST', body: pairs.join('&'), timeout: opt.timeout || 12000, headers: h }));
      return { ok: !!body, body: body };
    }catch(e){ return { ok: false, body: '', error: s(e && e.message || e) }; }
  }
  function clearMemCache(){ _memCache = {}; }

  /* ---------------- Category Helpers ---------------- */
  function categoryKey(name, u){
    var m = s(u).match(/\/categories\/([^\/?#]+)/i);
    var k = m ? m[1] : clean(name);
    k = safeDecode(k).toLowerCase().replace(/&/g, 'and').replace(/[_\s]+/g, '-').replace(/[^a-z0-9\u4e00-\u9fff-]+/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
    return k;
  }
  function categoryGroup(name, u){
    var k = categoryKey(name, u);
    if(/lesbian/.test(k)) return 'lesbian';
    if(/(?:^|-)gay(?:-|$)|bear-gay|bisexual-male|muscular-men/.test(k)) return 'gay';
    return 'straight';
  }
  function zhCategory(name, u){
    var raw = clean(name).replace(/[-_]+/g, ' ');
    if(/[\u4e00-\u9fff]/.test(raw)) return raw;
    var k = categoryKey(name, u);
    if(ZH_CATS[k]) return ZH_CATS[k];
    var b = k.replace(/-(?:gay|lesbian)$/, '');
    if(/-gay$/.test(k)) return (ZH_CATS[b] || raw) + '·男同';
    if(/-lesbian$/.test(k)) return (ZH_CATS[b] || raw) + '·女同';
    return raw;
  }

  /* ---------------- 2026 Live DOM Parsers (Exported for Testing) ---------------- */
  function videoId(u){
    var m = s(u).match(/[?&]viewkey=([a-zA-Z0-9]+)/i);
    return m ? m[1] : '';
  }
  function profileType(u){
    if(/\/pornstar\//i.test(u)) return 'pornstar';
    if(/\/model\//i.test(u)) return 'model';
    if(/\/channels\//i.test(u)) return 'channel';
    if(/\/users\//i.test(u)) return 'user';
    return '';
  }
  function parseVideos(html, pageUrlRef){
    var x = s(html), ref = pageUrlRef || base();
    var out = [], seen = {};
    // Match list items / blocks containing viewkey links
    var re = /<a\b[^>]*href=["']([^"']*view_video\.php\?[^"']*viewkey=([a-zA-Z0-9]+)[^"']*)["'][^>]*>([\s\S]*?)<\/a>/ig;
    var m;
    while((m = re.exec(x))){
      var href = absUrl(m[1], ref);
      var vk = m[2];
      if(!href || !vk || seen[vk]) continue;
      // Normalize canonical video url
      var canon = originOf(ref) + '/view_video.php?viewkey=' + vk;
      var tagOpen = m[0].slice(0, m[0].indexOf('>') + 1);
      var inner = m[3] || '';
      var ctx = sliceCtx(x, m.index, 400, 1400);
      var title = clean(attr(tagOpen, 'title') || attr(tagOpen, 'aria-label') || attr(tagOpen, 'data-title'));
      if(!title || /^(play\s*all|watch\s*all|video|全部播放|浏览)$/i.test(title)){
        var altM = inner.match(/\balt=["']([^"']{2,220})["']/i) || ctx.match(/class=["'][^"']*title[^"']*["'][^>]*>[\s\S]{0,200}?<a[^>]*>([^<]{2,220})<\/a>/i);
        if(altM) title = clean(decodeHtml(altM[1]));
      }
      if(!title) title = stripTags(inner);
      var img = pickImg(inner, ref) || pickImg(ctx, ref);
      if(!title || !img || title.length < 2 || /^(全部播放|播放全部|浏览片单|play all|watch all)$/i.test(title)) continue;
      var durM = ctx.match(/<var[^>]*class=["'][^"']*duration[^"']*["'][^>]*>([^<]+)<\/var>/i) || ctx.match(/class=["'][^"']*duration[^"']*["'][^>]*>([^<]{3,10})</i);
      var dur = durM ? clean(decodeHtml(durM[1])) : '';
      var viewsM = ctx.match(/class=["'][^"']*views[^"']*["'][\s\S]{0,120}?<var[^>]*>([^<]+)<\/var>/i) || ctx.match(/([\d.]+[KMB万亿]?)\s*(?:views?|次观看)/i);
      var views = viewsM ? clean(decodeHtml(viewsM[1])) : '';
      var rateM = ctx.match(/class=["'][^"']*value["'][^>]*>\s*(\d{1,3}%)\s*</i) || ctx.match(/rating-container[\s\S]{0,200}?(\d{1,3}%)/i);
      var rating = rateM ? rateM[1] : '';
      var is4k = /4K\b|2160p/i.test(ctx.slice(0, 600));
      var isHD = /class=["'][^"']*hd-thumbnail|>\s*HD\s*</i.test(ctx.slice(0, 800));
      var upM = ctx.match(/class=["'][^"']*usernameWrap[^"']*["'][\s\S]{0,400}?<a[^>]*href=["']([^"']+)["'][^>]*>([^<]+)<\/a>/i);
      var uploader = upM ? { url: absUrl(upM[1], ref), name: clean(decodeHtml(upM[2])) } : null;
      seen[vk] = 1;
      out.push({
        id: vk,
        type: 'video',
        url: canon,
        title: title,
        cover: img,
        duration: dur,
        views: views,
        rating: rating,
        is4k: is4k,
        isHD: isHD,
        uploader: uploader
      });
    }
    return out;
  }

  function parseMediaDefinitions(html){
    var raw = extractBracketArray(html, '"mediaDefinitions"');
    if(!raw) raw = extractBracketArray(html, 'mediaDefinitions');
    if(!raw) return [];
    try{
      var arr = JSON.parse(raw);
      return isArr(arr) ? arr : [];
    }catch(e){ return []; }
  }

  function sortSourcesByPref(sources, pref){
    var out = (sources || []).slice();
    var target = parseInt(pref, 10) || 0;
    out.sort(function(a, b){
      if(target > 0){
        if(a.quality === target && b.quality !== target) return -1;
        if(b.quality === target && a.quality !== target) return 1;
      }
      return (b.quality || 0) - (a.quality || 0);
    });
    return out;
  }

  function extractStreams(defs){
    var hls = [], mp4RemoteUrl = '', seen = {}, i, d, fmt, u, q;
    for(i = 0; i < (defs || []).length; i++){
      d = defs[i] || {};
      u = trim(s(d.videoUrl || d.video_url || d.url).replace(/\\\//g, '/'));
      fmt = clean(d.format).toLowerCase();
      if(!u) continue;
      if(fmt === 'mp4' && d.remote){
        mp4RemoteUrl = u;
        continue;
      }
      if(fmt === 'hls' || u.indexOf('.m3u8') >= 0){
        if(seen[u] || isArr(d.quality)) continue;
        q = parseInt(d.quality || d.height, 10) || 0;
        seen[u] = 1;
        hls.push({ url: u, quality: q, name: q ? (q + 'P HLS') : 'HLS', format: 'hls', defaultQuality: !!d.defaultQuality });
      }
    }
    hls.sort(function(a, b){ return (b.quality || 0) - (a.quality || 0); });
    return { hls: hls, mp4RemoteUrl: mp4RemoteUrl };
  }

  function parseComments(html, ref){
    var x = s(html), u = ref || base();
    var starts = [], re = /<(?:div|li)\b[^>]*class=["'][^"']*commentBlock[^"']*["'][^>]*>/ig, m;
    while((m = re.exec(x))) starts.push(m.index);
    var out = [], seen = {}, i;
    for(i = 0; i < starts.length && i < 60; i++){
      var block = x.slice(starts[i], i + 1 < starts.length ? starts[i + 1] : Math.min(x.length, starts[i] + 9000));
      var msgM = block.match(/class=["'][^"']*commentMessage[^"']*["'][^>]*>([\s\S]{0,4000}?)<\/(?:div|span|p)>/i);
      var content = msgM ? stripTags(msgM[1]) : '';
      if(!content || content.length > 3000) continue;
      var as = allAnchors(block, u), author = '', avatar = '', j;
      for(j = 0; j < as.length; j++){
        if(profileType(as[j].href)){
          author = clean(as[j].text || as[j].title);
          avatar = as[j].img || pickImg(block, u);
          if(author) break;
        }
      }
      if(!author){
        var am = block.match(/class=["'][^"']*(?:usernameLink|username|userName)[^"']*["'][^>]*>([\s\S]{0,160}?)<\//i);
        author = am ? stripTags(am[1]) : '用户';
      }
      if(!avatar) avatar = pickImg(block, u);
      var tm = block.match(/class=["'][^"']*(?:commentDate|date|timestamp|time)[^"']*["'][^>]*>([^<]{1,80})</i);
      var lk = block.match(/class=["'][^"']*(?:votesUp|voteCount|likes)[^"']*["'][^>]*>([^<]{1,30})</i);
      var key = author + '|' + content;
      if(seen[key]) continue;
      seen[key] = 1;
      out.push({ author: author, avatar: avatar, content: content, time: tm ? clean(tm[1]) : '', likes: lk ? clean(lk[1]) : '' });
    }
    return out;
  }

  function parseDetail(html, url){
    var x = s(html), u = url || base();
    var title = clean((meta(x, 'og:title') || meta(x, 'twitter:title') || '').replace(/\s*[-|｜]\s*Pornhub.*$/i, ''));
    if(!title){
      var h1 = x.match(/<h1\b[^>]*>([\s\S]{1,300}?)<\/h1>/i);
      if(h1) title = stripTags(h1[1]);
    }
    var cover = meta(x, 'og:image') || meta(x, 'twitter:image') || '';
    var rawDesc = clean(meta(x, 'og:description') || meta(x, 'description') || '');
    var desc = isSeoBoilerplate(rawDesc) ? '' : rawDesc;
    var dur = '';
    var dm = x.match(/["']video_duration["']\s*[:=]\s*["']?(\d{1,6})/i);
    if(dm){
      var sec = parseInt(dm[1], 10) || 0;
      var hh = Math.floor(sec / 3600), mm = Math.floor((sec % 3600) / 60), ss = sec % 60;
      dur = (hh > 0 ? (hh + ':' + (mm < 10 ? '0' : '')) : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
    }
    var viewsM = x.match(/class=["']views["'][^>]*>[\s\S]{0,80}?<span[^>]*class=["']count["'][^>]*>([^<]+)<\/span>/i) || x.match(/<span[^>]*class=["']count["'][^>]*>([^<]{1,20})<\/span>/i);
    var views = viewsM ? clean(decodeHtml(viewsM[1])) : '';
    var rateM = x.match(/class=["'][^"']*percent(?:age)?["'][^>]*>\s*(\d{1,3}%)\s*</i);
    var rating = rateM ? rateM[1] : '';
    var dateM = x.match(/["']uploadDate["']\s*:\s*["']([^"']{4,32})["']/i) || x.match(/class=["'][^"']*videoInfo["'][^>]*>([^<]{4,40})</i);
    var date = dateM ? clean(dateM[1]).replace(/T.*$/, '') : '';

    // Uploader from .video-info-row.userRow
    var creator = null;
    var urM = x.match(/class=["'][^"']*video-info-row\s+userRow["'][\s\S]{0,2600}/i) || x.match(/class=["'][^"']*userInfoBlock["'][\s\S]{0,2200}/i);
    if(urM){
      var ua = allAnchors(urM[0], u), ai;
      var av = pickImg(urM[0], u);
      for(ai = 0; ai < ua.length; ai++){
        var tp = profileType(ua[ai].href);
        if(!tp) continue;
        var nm = clean(ua[ai].text || ua[ai].title);
        if(nm && !/^\d+$/.test(nm)){
          creator = { type: 'person', personType: tp, url: ua[ai].href, name: nm, avatar: av || ua[ai].img };
          break;
        }
      }
    }

    // Categories & Tags
    var cats = [], tags = [];
    var cwM = x.match(/class=["'][^"']*categoriesWrapper["'][^>]*>([\s\S]{0,4000}?)<\/div>/i);
    if(cwM){
      var ca = allAnchors(cwM[1], u), ci;
      for(ci = 0; ci < ca.length; ci++){
        if(/\/video\?c=\d+|\/categories\//i.test(ca[ci].href)){
          var cn = clean(ca[ci].text || ca[ci].title);
          if(cn && cn.length <= 40 && !/^(类别|热门类别|categories|all)$/i.test(cn)) cats.push({ name: zhCategory(cn, ca[ci].href), url: ca[ci].href });
        }
      }
    }
    var twM = x.match(/class=["'][^"']*tagsWrapper["'][^>]*>([\s\S]{0,6000}?)<\/div>/i);
    if(twM){
      var ta = allAnchors(twM[1], u), ti;
      for(ti = 0; ti < ta.length; ti++){
        var tn = clean(ta[ti].text || ta[ti].title);
        if(tn && tn.length <= 40 && !/^(标签|tags|suggest|\+)$/i.test(tn)){
          tags.push({ name: tn, url: ta[ti].href });
        }
      }
    }

    var defs = parseMediaDefinitions(x);
    var streams = extractStreams(defs);
    var comments = parseComments(x, u);
    var ccM = x.match(/id=["']cmtCount["'][^>]*>\s*(\d[\d,.]*)\s*</i) || x.match(/评论\s*[（(]\s*(\d[\d,.]*)\s*[）)]/i) || x.match(/Comments?\s*\(\s*(\d[\d,.]*)\s*\)/i);
    var commentCount = (ccM && /\d/.test(ccM[1])) ? clean(ccM[1]) : (comments.length ? String(comments.length) : '');
    var related = parseVideos(x, u).filter(function(v){ return v.id !== videoId(u); }).slice(0, 20);

    return {
      id: videoId(u),
      url: u,
      title: title || '视频',
      cover: cover,
      desc: desc,
      duration: dur,
      views: views,
      rating: rating,
      date: date,
      creator: creator,
      categories: uniqBy(cats, function(z){ return z.url; }).slice(0, 18),
      tags: uniqBy(tags, function(z){ return z.url; }).slice(0, 24),
      sources: streams.hls,
      mp4RemoteUrl: streams.mp4RemoteUrl,
      comments: comments,
      commentCount: commentCount,
      related: related
    };
  }

  function parseCategories(html, ref){
    var x = s(html), u = ref || base();
    var out = [], seen = {}, as = allAnchors(x, u), i;
    for(i = 0; i < as.length; i++){
      var it = as[i];
      if(!(/\/video\?c=\d+/i.test(it.href) || /\/categories\/[a-z0-9-]+/i.test(it.href))) continue;
      var rawName = clean(it.text || it.title).replace(/[\d.,万亿KMB]+\s*(?:Videos?|视频|影片)/ig, '').replace(/\s+/g, ' ');
      if(!rawName || rawName.length > 48 || /^(all|categories|热门类别|所有类别|类别|more|view all)$/i.test(rawName)) continue;
      var key = categoryKey(rawName, it.href);
      if(!key || seen[key]) continue;
      var ctx = sliceCtx(x, it.index, 250, 700);
      var img = it.img || pickImg(ctx, u);
      seen[key] = 1;
      out.push({
        type: 'category',
        key: key,
        name: zhCategory(rawName, it.href),
        rawName: rawName,
        url: it.href,
        cover: img,
        group: categoryGroup(rawName, it.href)
      });
    }
    return out;
  }

  function parseCreators(html, ref, onlyType){
    var x = s(html), u = ref || base(), out = [], seen = {};
    // 1. Live <li class="performerCard"> (pornstars & models)
    var pcRe = /<li\b[^>]*class=["'][^"']*performerCard[^"']*["'][^>]*>([\s\S]*?)<\/li>/ig, m;
    while((m = pcRe.exec(x))){
      var blk = m[1];
      var as = allAnchors(blk, u), j, target = null, tp = '';
      for(j = 0; j < as.length; j++){
        tp = profileType(as[j].href);
        if(tp && (!onlyType || tp === onlyType)){ target = as[j]; break; }
      }
      if(!target || seen[target.href]) continue;
      var nmM = blk.match(/class=["'][^"']*(?:performerName|performerCardName|pornStarName|pornstarName)[^"']*["'][^>]*>([\s\S]{0,400}?)<\/(?:a|span)>/i);
      var altM = blk.match(/<img\b[^>]*\balt=["']([^"']{2,100})["']/i);
      var name = clean(nmM ? stripTags(nmM[1]) : (altM ? decodeHtml(altM[1]) : (target.title || target.text)));
      if(!name || /^\d+$/.test(name)) name = clean(altM ? decodeHtml(altM[1]) : '');
      if(!name || /^\d+$/.test(name)) continue;
      var img = pickImg(blk, u);
      if(!img) continue;
      var rankM = blk.match(/class=["'][^"']*(?:rankNumber|rank_number)[^"']*["'][^>]*>\s*(\d+)/i);
      var cntM = blk.match(/class=["'](?:[^"']*\s)?(?:videosCount|videosNumber)(?:\s[^"']*)?["'][^>]*>([\s\S]{0,120}?)<\/(?:div|span)>/i);
      var vwM = blk.match(/class=["'](?:[^"']*\s)?(?:viewsCount|viewsNumber)(?:\s[^"']*)?["'][^>]*>([\s\S]{0,120}?)<\/(?:div|span)>/i);
      var verified = /verified-icon|verifiedPornstar|verifiedIcon/i.test(blk);
      var descParts = [];
      if(rankM) descParts.push('#' + clean(rankM[1]));
      if(verified) descParts.push('✓认证');
      if(cntM) descParts.push(stripTags(cntM[1]));
      if(vwM) descParts.push(stripTags(vwM[1]));
      seen[target.href] = 1;
      out.push({ type: 'person', personType: tp, url: target.href, name: name, avatar: img, desc: descParts.join(' · ') });
    }
    if(out.length) return out;

    // 2. Fallback for channels / users / search results
    var liRe = /<(?:li|div|article)\b[^>]*class=["'][^"']*(?:channelBox|userBox|searchResult|listItem|avatarBox|userLink|subscription)[^"']*["'][^>]*>([\s\S]{0,3000}?)<\/(?:li|div|article)>/ig;
    while((m = liRe.exec(x))){
      var b2 = m[1], a2 = allAnchors(b2, u), t2 = null, tp2 = '';
      for(var k = 0; k < a2.length; k++){
        tp2 = profileType(a2[k].href);
        if(tp2 && (!onlyType || tp2 === onlyType)){ t2 = a2[k]; break; }
      }
      if(!t2 || seen[t2.href]) continue;
      var n2 = clean(t2.title || t2.text);
      var im2 = t2.img || pickImg(b2, u);
      if(!n2 || !im2 || n2.length > 60) continue;
      seen[t2.href] = 1;
      out.push({ type: 'person', personType: tp2, url: t2.href, name: n2, avatar: im2, desc: tp2 });
    }
    if(out.length) return out;

    // 3. Final generic anchor scan scoped to main wrapper (skip header/nav)
    var mainIdx = x.search(/id=["'](?:channelsWrapper|pornstarsList|popularPornstars|searchResults|container)["']/i);
    var region = mainIdx >= 0 ? x.slice(mainIdx) : x;
    var all = allAnchors(region, u), i;
    for(i = 0; i < all.length; i++){
      var it = all[i], ptp = profileType(it.href);
      if(!ptp || (onlyType && ptp !== onlyType) || seen[it.href]) continue;
      var nm2 = clean(it.text || it.title);
      if(!nm2 || nm2.length > 60 || /^(play|watch|videos?|more|all|subscribe|频道|模特|演员|订阅)$/i.test(nm2)) continue;
      var ctx = sliceCtx(region, it.index, 400, 900);
      var av2 = it.img || pickImg(ctx, u);
      if(!av2) continue;
      seen[it.href] = 1;
      out.push({ type: 'person', personType: ptp, url: it.href, name: nm2, avatar: av2, desc: ptp });
    }
    return out;
  }

  function parseCreatorDetail(html, url){
    var x = s(html), u = url || base();
    var name = clean((meta(x, 'og:title') || meta(x, 'twitter:title') || '').replace(/\s*[-|｜]\s*Pornhub.*$/i, ''));
    if(!name){
      var h1 = x.match(/<h1\b[^>]*>([\s\S]{1,200}?)<\/h1>/i);
      if(h1) name = stripTags(h1[1]);
    }
    var avM = x.match(/<img\b[^>]*id=["']getAvatar["'][^>]*>/i);
    var avatar = avM ? pickImg(avM[0], u) : '';
    if(!avatar){
      var hdr = x.match(/class=["'][^"']*topProfileHeader[^"']*["'][\s\S]{0,6000}/i);
      if(hdr) avatar = pickImg(hdr[0], u);
    }
    if(!avatar) avatar = meta(x, 'og:image') || '';
    var rawDesc = clean(meta(x, 'og:description') || meta(x, 'description') || '');
    var bio = isSeoBoilerplate(rawDesc) ? '' : rawDesc;
    var videos = parseVideos(x, u);
    var pt = profileType(u);
    var shortDesc = [zhPersonType(pt), videos.length ? (videos.length + ' 部作品') : ''].filter(Boolean).join(' · ');
    return {
      type: 'person',
      personType: pt,
      url: u,
      name: name || '创作者',
      avatar: avatar,
      desc: shortDesc,
      bio: bio,
      videos: videos
    };
  }

  function parseShorts(html, ref){
    var x = s(html), u = ref || base(), raw = extractBracketArray(x, 'JSON_SHORTIES');
    if(!raw) return [];
    var arr = [];
    try{ arr = JSON.parse(raw); }catch(e){ return []; }
    if(!isArr(arr)) return [];
    var out = [], seen = {}, i, item, vk, title, cover, streams, likes, link;
    for(i = 0; i < arr.length; i++){
      item = arr[i] || {};
      vk = clean(item.vkey);
      if(!vk || seen[vk]) continue;
      title = clean(decodeHtml(item.videoTitle || item.title || ''));
      cover = absUrl(item.imageUrl || item.thumb || '', u);
      if(!title || !cover) continue;
      streams = extractStreams(item.mediaDefinitions || []);
      likes = clean(item.likeInfo || (item.likeNumber !== undefined ? String(item.likeNumber) : ''));
      link = absUrl(item.linkUrl || (originOf(u) + '/view_video.php?viewkey=' + vk), u);
      seen[vk] = 1;
      out.push({
        id: vk,
        type: 'short',
        title: title,
        cover: cover,
        url: link,
        shortieUrl: absUrl(item.shortieUrl || (originOf(u) + '/shorties/' + vk), u),
        likes: likes,
        isHD: !!item.isHD,
        sources: streams.hls
      });
    }
    return out;
  }

  function parseGifs(html, ref){
    var x = s(html), u = ref || base(), out = [], seen = {};
    var re = /<li\b[^>]*>([\s\S]*?)<\/li>/ig, m;
    while((m = re.exec(x))){
      var blk = m[1];
      if(!/\/gif\/\d+/i.test(blk)) continue;
      var gm = blk.match(/href=["']([^"']*\/gif\/(\d+)[^"']*)["']/i);
      if(!gm) continue;
      var id = gm[2];
      if(seen[id]) continue;
      var mp4M = blk.match(/\bdata-mp4=["']([^"']+)["']/i);
      var mp4 = mp4M ? absUrl(mp4M[1], u) : '';
      var cover = pickImg(blk, u);
      var tM = blk.match(/class=["'][^"']*title[^"']*["'][^>]*>([^<]+)</i) || blk.match(/\btitle=["']([^"']{2,180})["']/i) || blk.match(/\balt=["']([^"']{2,180})["']/i);
      var title = tM ? clean(decodeHtml(tM[1])) : ('GIF ' + id);
      if(!cover && !mp4) continue;
      seen[id] = 1;
      out.push({
        id: id,
        type: 'gif',
        title: title,
        cover: cover,
        mp4: mp4,
        url: absUrl(gm[1], u)
      });
    }
    return out;
  }

  function parsePlaylists(html, ref){
    var x = s(html), u = ref || base(), out = [], seen = {};
    var re = /<(?:li|div)\b[^>]*class=["'][^"']*(?:playlist|videoBox)[^"']*["'][^>]*>([\s\S]{0,4000}?)<\/(?:li|div)>/ig, m;
    // Direct scan around viewPlaylistLink for 2026 DOM accuracy
    var vplRe = /class=["'][^"']*viewPlaylistLink[^"']*["'][^>]*href=["']([^"']*\/playlist\/(\d+)[^"']*)["']/ig;
    while((m = vplRe.exec(x))){
      var pid = m[2];
      if(seen[pid]) continue;
      var href = originOf(u) + '/playlist/' + pid;
      var ctx = sliceCtx(x, m.index, 600, 1800);
      var cover = pickImg(ctx, u);
      var tM = ctx.match(/class=["'][^"']*(?:title|playlistTitle)[^"']*["'][^>]*>[\s\S]{0,200}?<a[^>]*>([^<]{2,180})<\/a>/i) || ctx.match(/<img\b[^>]*alt=["']([^"']{2,180})["']/i);
      var title = tM ? clean(decodeHtml(tM[1])) : '';
      if(!title || /^(browse|view playlist|浏览片单|播放全部)$/i.test(title) || !cover) continue;
      var cntM = ctx.match(/(\d[\d,.]*)\s*(?:videos?|个视频|视频|影片)/i);
      seen[pid] = 1;
      out.push({ type: 'collection', id: pid, url: href, title: title, cover: cover, itemCount: cntM ? cntM[1] : '', desc: cntM ? (cntM[1] + ' 个视频') : '公开片单' });
    }
    if(out.length) return out;
    // Fallback list scan
    while((m = re.exec(x))){
      var blk = m[1];
      var pm = blk.match(/href=["']([^"']*\/playlist\/(\d+)[^"']*)["']/i);
      if(!pm || seen[pm[2]]) continue;
      var c2 = pickImg(blk, u);
      var t2M = blk.match(/\balt=["']([^"']{2,180})["']/i) || blk.match(/\btitle=["']([^"']{2,180})["']/i);
      var t2 = t2M ? clean(decodeHtml(t2M[1])) : '';
      if(!t2 || !c2 || /^(browse|view playlist|浏览片单|播放全部)$/i.test(t2)) continue;
      seen[pm[2]] = 1;
      out.push({ type: 'collection', id: pm[2], url: originOf(u) + '/playlist/' + pm[2], title: t2, cover: c2, desc: '公开片单' });
    }
    return out;
  }

  function parsePlaylistContract(html, url){
    var x = s(html);
    var idM = x.match(/var\s+playlistId\s*=\s*["']([^"']+)["']/i) || s(url).match(/\/playlist\/(\d+)/i);
    var cntM = x.match(/var\s+itemsCount\s*=\s*(\d+)/i) || x.match(/\bitemsCount\s*[:=]\s*(\d+)/i);
    var tokM = x.match(/var\s+token\s*=\s*["']([^"']+)["']/i) || x.match(/\btoken\s*[:=]\s*["']([^"']+)["']/i);
    var count = cntM ? (parseInt(cntM[1], 10) || 0) : 0;
    return {
      id: idM ? idM[1] : '',
      count: count,
      token: tokM ? decodeHtml(tokM[1]) : '',
      pages: count > 36 ? (Math.ceil((count - 36) / 40) + 1) : 1
    };
  }

  /* ---------------- PlayModel Builder (Always Referer + Origin + UA) ---------------- */
  function buildPlayModel(pageUrlRef, sources, prefQ){
    var list = sortSourcesByPref(sources, prefQ);
    if(!list.length) return '';
    var orig = originOf(pageUrlRef || base());
    var urls = [], names = [], headers = [], i;
    for(i = 0; i < list.length; i++){
      urls.push(list[i].url);
      names.push(list[i].name || (list[i].quality ? (list[i].quality + 'P') : 'HLS'));
      headers.push({ 'Referer': pageUrlRef || (orig + '/'), 'Origin': orig, 'User-Agent': UA });
    }
    return JSON.stringify({ urls: urls, names: names, headers: headers });
  }

  function resolvePlay(videoUrl, preferredQ){
    videoUrl = absUrl(videoUrl, base());
    if(!videoUrl) return 'toast://缺少视频地址';
    var pref = preferredQ || prefQuality();
    var r = fetchHtml(videoUrl, { ttl: 120000, auth: accountReady(), ref: base() + '/' });
    var det = r.ok ? parseDetail(r.body, videoUrl) : null;
    if(!det || (!det.sources.length && !det.mp4RemoteUrl)){
      r = fetchHtml(videoUrl, { ttl: 0, force: true, auth: accountReady(), ref: base() + '/' });
      det = r.ok ? parseDetail(r.body, videoUrl) : null;
    }
    if(det){
      if(pref === 'mp4' && det.mp4RemoteUrl){
        var mp = fetchHtml(det.mp4RemoteUrl, { raw: true, ttl: 0, force: true, auth: accountReady(), ref: videoUrl, accept: 'application/json' });
        if(mp.ok){
          try{
            var arr = JSON.parse(mp.body);
            if(isArr(arr) && arr.length){
              var mpList = [];
              for(var i = 0; i < arr.length; i++){
                if(arr[i] && arr[i].videoUrl){
                  var qq = parseInt(arr[i].quality, 10) || 0;
                  mpList.push({ url: arr[i].videoUrl, quality: qq, name: (qq ? qq + 'P' : 'MP4') + ' MP4' });
                }
              }
              if(mpList.length) return buildPlayModel(videoUrl, mpList, 'auto');
            }
          }catch(e){}
        }
        return 'toast://原站未返回直链 MP4，请切换 HLS 画质播放';
      }
      if(det.sources.length){
        return buildPlayModel(videoUrl, det.sources, pref);
      }
      if(det.mp4RemoteUrl){
        var mr = fetchHtml(det.mp4RemoteUrl, { raw: true, ttl: 60000, auth: accountReady(), ref: videoUrl, accept: 'application/json' });
        if(mr.ok){
          try{
            var ma = JSON.parse(mr.body), ml = [];
            for(var j = 0; j < (ma || []).length; j++){
              if(ma[j] && ma[j].videoUrl){
                var q2 = parseInt(ma[j].quality, 10) || 0;
                ml.push({ url: ma[j].videoUrl, quality: q2, name: (q2 ? q2 + 'P' : 'MP4') + ' MP4' });
              }
            }
            if(ml.length) return buildPlayModel(videoUrl, ml, pref);
          }catch(e){}
        }
      }
    }
    return 'video://' + videoUrl;
  }

  /* ---------------- UI Helpers (Brand-Orange #FF9000) ---------------- */
  function tab(title, active, url, colType){
    return {
      title: title,
      url: url,
      col_type: colType || 'scroll_button',
      extra: {
        lineVisible: false,
        backgroundColor: active ? BRAND : IDLE,
        textColor: active ? '#FFFFFF' : ''
      }
    };
  }
  function section(d, title, rightUrl, rightDesc){
    d.push({
      title: title,
      desc: rightDesc || '',
      pic_url: rightUrl ? RIGHT : '',
      img: rightUrl ? RIGHT : '',
      col_type: rightUrl ? 'text_icon' : 'text_1',
      url: rightUrl || 'hiker://empty',
      extra: { lineVisible: false }
    });
  }
  function emptyBox(d, title, desc, webUrl){
    d.push({ title: title, desc: desc || '', col_type: 'text_center_1', url: 'hiker://empty', extra: { lineVisible: false } });
    if(webUrl){
      d.push({ title: '在官方网页打开核对', desc: webUrl, col_type: 'text_1', url: 'web://' + webUrl, extra: { lineVisible: false } });
    }
  }
  function playLazy(videoUrl, q){
    return $('#noLoading#').lazyRule(function(u, pq){
      try{ return $.require('pornhub').resolvePlay(u, pq); }catch(e){ return 'toast://播放失败：' + String(e && e.message || e); }
    }, videoUrl, q || '');
  }
  function toggleLocalFavLazy(kind, item){
    var gs = getFavGroups(kind);
    var already = Store.has(favKeyOf(kind), item.url);
    if(gs.length <= 1 && !already){
      return $('#noLoading#').lazyRule(function(k, raw){
        try{
          var on = $.require('pornhub').toggleLocal(k, JSON.parse(raw));
          refreshPage(false);
          return 'toast://' + (on ? '已加入默认收藏' : '已取消本地收藏');
        }catch(e){ return 'toast://操作失败'; }
      }, kind, JSON.stringify(item));
    }
    var opts = gs.slice();
    if(already) opts.push('取消收藏');
    return $(opts, 2).select(function(k, raw){
      var choice = String(input || '');
      if(!choice) return 'hiker://empty';
      var obj = JSON.parse(raw);
      if(choice === '取消收藏'){
        $.require('pornhub').removeLocalFav(k, obj.url);
        refreshPage(false);
        return 'toast://已取消本地收藏';
      }
      $.require('pornhub').saveLocalFav(k, obj, choice);
      refreshPage(false);
      return 'toast://已收藏至「' + choice + '」';
    }, kind, JSON.stringify(item));
  }
  function favActionJs(kind, item){
    return $.toString(function(k, raw){
      try{
        var obj = JSON.parse(raw);
        var ph = $.require('pornhub');
        var on = ph.toggleLocal(k, obj);
        return 'toast://' + (on ? '已加入本地收藏' : '已取消本地收藏');
      }catch(e){ return 'toast://操作失败'; }
    }, kind, JSON.stringify(item));
  }
  function renderVideoCard(v, colType){
    var metaParts = [];
    if(v.is4k) metaParts.push('4K');
    else if(v.isHD) metaParts.push('HD');
    if(v.duration) metaParts.push(v.duration);
    if(v.rating) metaParts.push('★' + v.rating);
    if(v.views) metaParts.push(v.views);
    var desc = metaParts.join(' · ');
    var favObj = { type: 'video', url: v.url, title: v.title, cover: v.cover, desc: desc, time: now() };
    var longClick = [
      {
        title: '▶ 立即播放',
        js: $.toString(function(u){
          try{ return $.require('pornhub').resolvePlay(u, ''); }catch(e){ return 'toast://播放失败'; }
        }, v.url)
      },
      {
        title: Store.has(KEYS.favVideo, v.url) ? '取消本地收藏' : '⭐ 本地收藏',
        js: favActionJs('video', favObj)
      },
      {
        title: '📋 复制链接',
        js: $.toString(function(u){
          try{ if(typeof setClipBoard === 'function') setClipBoard(u); else if(typeof copy === 'function') copy(u); }catch(e){}
          return 'toast://已复制视频链接';
        }, v.url)
      }
    ];
    if(v.uploader && v.uploader.url){
      longClick.splice(2, 0, {
        title: '👤 ' + v.uploader.name,
        js: $.toString(function(u, nm){
          return 'hiker://page/pornhubCreator?page=fypage&rule=&simple=true&u=' + encodeURIComponent(u) + '&n=' + encodeURIComponent(nm);
        }, v.uploader.url, v.uploader.name)
      });
    }
    return {
      title: v.title,
      desc: desc,
      pic_url: imgWithRef(v.cover, v.url),
      img: imgWithRef(v.cover, v.url),
      col_type: colType || coverLayout(),
      url: pageUrl('pornhubDetail', { u: v.url, n: v.title }),
      extra: { lineVisible: false, ph_u: v.url, ph_n: v.title, pageTitle: v.title, longClick: longClick }
    };
  }
  function renderVideos(d, list, colType){
    for(var i = 0; i < (list || []).length; i++) d.push(renderVideoCard(list[i], colType));
  }
  function renderPersonCard(p){
    var av = imgWithRef(p.avatar, p.url) || localIcon('creators');
    var labelDesc = p.desc || zhPersonType(p.personType);
    var favObj = { type: 'person', url: p.url, title: p.name || '创作者', cover: p.avatar || '', desc: labelDesc, time: now() };
    return {
      title: p.name || '创作者',
      desc: labelDesc,
      pic_url: av,
      img: av,
      col_type: 'avatar',
      url: pageUrl('pornhubCreator', { u: p.url, n: p.name }),
      extra: {
        lineVisible: false,
        ph_u: p.url,
        ph_n: p.name || '创作者',
        pageTitle: p.name || '创作者',
        longClick: [
          { title: Store.has(KEYS.favPerson, p.url) ? '取消收藏创作者' : '⭐ 收藏创作者', js: favActionJs('person', favObj) },
          { title: '📋 复制主页链接', js: $.toString(function(u){ try{ if(typeof setClipBoard==='function') setClipBoard(u); else if(typeof copy==='function') copy(u); }catch(e){} return 'toast://已复制'; }, p.url) }
        ]
      }
    };
  }
  function renderPlaylistCard(pl){
    var favObj = { type: 'collection', url: pl.url, title: pl.title, cover: pl.cover || '', desc: pl.desc || (pl.itemCount ? (pl.itemCount + ' 个视频') : '公开片单'), time: now() };
    return {
      title: pl.title,
      desc: pl.desc || (pl.itemCount ? (pl.itemCount + ' 个视频') : '公开片单'),
      pic_url: imgWithRef(pl.cover, pl.url),
      img: imgWithRef(pl.cover, pl.url),
      col_type: 'movie_2',
      url: pageUrl('pornhubPlaylist', { u: pl.url, n: pl.title, im: pl.cover }),
      extra: {
        lineVisible: false,
        ph_u: pl.url,
        ph_n: pl.title,
        ph_im: pl.cover || '',
        pageTitle: pl.title,
        longClick: [
          { title: Store.has(KEYS.favPlaylist, pl.url) ? '取消收藏片单' : '⭐ 收藏片单', js: favActionJs('collection', favObj) },
          { title: '📋 复制片单链接', js: $.toString(function(u){ try{ if(typeof setClipBoard==='function') setClipBoard(u); else if(typeof copy==='function') copy(u); }catch(e){} return 'toast://已复制'; }, pl.url) }
        ]
      }
    };
  }
  function renderCategoryFavCard(cat, colType){
    var favObj = { type: 'category', url: cat.url, title: cat.name || cat.title, cover: cat.cover || '', desc: cat.desc || '分类', time: now() };
    return {
      title: cat.name || cat.title,
      desc: cat.desc || '',
      pic_url: cat.cover ? imgWithRef(cat.cover, cat.url) : '',
      img: cat.cover ? imgWithRef(cat.cover, cat.url) : '',
      col_type: colType || (cat.cover ? 'movie_3' : 'flex_button'),
      url: pageUrl('pornhubCategory', { u: cat.url, n: cat.name || cat.title }),
      extra: {
        lineVisible: false,
        ph_u: cat.url,
        ph_n: cat.name || cat.title,
        ph_im: cat.cover || '',
        pageTitle: cat.name || cat.title,
        longClick: [
          { title: Store.has(KEYS.favCategory, cat.url) ? '取消收藏分类' : '⭐ 收藏分类', js: favActionJs('category', favObj) }
        ]
      }
    };
  }
  function renderShortCard(sh){
    var playUrl = sh.sources && sh.sources.length
      ? $('#noLoading#').lazyRule(function(srcJson, pageU){
          try{ return $.require('pornhub').buildPlayModel(pageU, JSON.parse(srcJson), ''); }catch(e){ return 'toast://播放失败'; }
        }, JSON.stringify(sh.sources), sh.shortieUrl || sh.url)
      : playLazy(sh.url, '');
    return {
      title: sh.title,
      desc: (sh.isHD ? 'HD · ' : '') + (sh.likes ? ('❤ ' + sh.likes) : 'Shorts'),
      pic_url: imgWithRef(sh.cover, sh.shortieUrl || sh.url),
      img: imgWithRef(sh.cover, sh.shortieUrl || sh.url),
      col_type: 'movie_3',
      url: playUrl,
      extra: {
        lineVisible: false,
        longClick: [
          {
            title: '查看原视频详情',
            js: $.toString(function(u, t){
              return 'hiker://page/pornhubDetail?rule=&simple=true&u=' + encodeURIComponent(u) + '&n=' + encodeURIComponent(t);
            }, sh.url, sh.title)
          },
          {
            title: '⭐ 本地收藏',
            js: $.toString(function(raw){
              try{
                var on = $.require('pornhub').toggleLocal('video', JSON.parse(raw));
                return 'toast://' + (on ? '已加入本地收藏' : '已取消本地收藏');
              }catch(e){ return 'toast://操作失败'; }
            }, JSON.stringify({ type: 'video', url: sh.url, title: sh.title, cover: sh.cover, desc: 'Shorts', time: now() }))
          },
          {
            title: '📋 复制链接',
            js: $.toString(function(u){
              try{ if(typeof setClipBoard === 'function') setClipBoard(u); else if(typeof copy === 'function') copy(u); }catch(e){}
              return 'toast://已复制链接';
            }, sh.url)
          }
        ]
      }
    };
  }
  function renderGifCard(g){
    var playUrl = g.mp4
      ? ($('#noLoading#').lazyRule(function(mp4, ref){
          return JSON.stringify({ urls: [mp4], names: ['GIF MP4'], headers: [{ 'Referer': ref, 'Origin': ref.replace(/^(https?:\/\/[^\/]+).*$/, '$1'), 'User-Agent': 'Mozilla/5.0' }] });
        }, g.mp4, g.url))
      : ('web://' + g.url);
    return {
      title: g.title,
      desc: g.mp4 ? 'MP4 动图' : 'GIF 网页',
      pic_url: imgWithRef(g.cover, g.url),
      img: imgWithRef(g.cover, g.url),
      col_type: 'movie_2',
      url: playUrl,
      extra: {
        lineVisible: false,
        longClick: [
          { title: '在官方页打开', js: $.toString(function(u){ return 'web://' + u; }, g.url) },
          { title: '📋 复制链接', js: $.toString(function(u){ try{ setClipBoard(u); }catch(e){} return 'toast://已复制'; }, g.url) }
        ]
      }
    };
  }

  /* ---------------- Data Providers ---------------- */
  function fetchVideoFeed(mode, period, p){
    var b = base(), u = '';
    if(mode === 'recommended' && accountReady()) u = queryPage(b + '/recommended', p);
    else if(mode === 'feed' && accountReady()) u = queryPage(b + '/feeds?section=videos', p);
    else if(mode === 'newest') u = queryPage(b + '/video?o=cm', p);
    else if(mode === 'viewed') u = queryPage(b + '/video?o=mv' + (period && period !== 'a' ? ('&t=' + period) : ''), p);
    else if(mode === 'rated') u = queryPage(b + '/video?o=tr' + (period && period !== 'a' ? ('&t=' + period) : ''), p);
    else if(mode === 'longest') u = queryPage(b + '/video?o=lg', p);
    else u = queryPage(b + '/video?o=ht' + (period && period !== 'a' ? ('&t=' + period) : ''), p);

    var r = fetchHtml(u, { auth: mode === 'recommended' || mode === 'feed', ttl: 120000 });
    var items = r.ok ? parseVideos(r.body, u) : [];
    return { ok: r.ok, url: u, items: items, error: r.error };
  }

  function fetchCategories(){
    var u = base() + '/categories';
    var r = fetchHtml(u, { ttl: 1800000 });
    var cards = r.ok ? parseCategories(r.body, u) : [];
    if(!cards.length && base() !== DEFAULT_BASE){
      u = DEFAULT_BASE + '/categories';
      r = fetchHtml(u, { ttl: 1800000 });
      cards = r.ok ? parseCategories(r.body, u) : [];
    }
    return { ok: r.ok, url: u, items: cards, error: r.error };
  }

  function fetchAccountVideos(kind, p){
    var nm = accountName();
    if(!accountReady()) return { ok: false, url: '', items: [], error: '请先登录并同步 X5 会话' };
    var u = '';
    if(kind === 'favorites' || kind === 'history' || kind === 'subscriptions'){
      if(!accountIdentityReady()) return { ok: false, url: '', items: [], error: '请先在账号页手动绑定用户名' };
      u = kind === 'favorites' ? (base() + '/users/' + enc(nm) + '/videos/favorites')
        : kind === 'history' ? (base() + '/users/' + enc(nm) + '/videos/recent')
        : (base() + '/users/' + enc(nm) + '/subscriptions');
    } else if(kind === 'recommended'){
      u = base() + '/recommended';
    } else {
      u = base() + '/feeds?section=videos';
    }
    u = queryPage(u, p);
    var r = fetchHtml(u, { auth: true, ttl: 60000 });
    if(!r.ok) return { ok: false, url: u, items: [], error: r.error };
    if(kind === 'subscriptions') return { ok: true, url: u, items: parseCreators(r.body, u, ''), error: '' };
    return { ok: true, url: u, items: parseVideos(r.body, u), error: '' };
  }

  function toggleOnlineFavorite(videoUrl){
    if(!accountReady()) return { ok: false, message: '请先登录并同步 X5 会话' };
    var r = fetchHtml(videoUrl, { auth: true, force: true, ttl: 0 });
    if(!r.ok) return { ok: false, message: '读取视频页失败' };
    var idM = r.body.match(/\bvideo_id["']?\s*[:=]\s*["']?(\d+)/i) || r.body.match(/\bdata-video-id=["'](\d+)["']/i);
    var tokM = r.body.match(/\btoken\s*=\s*["']([^"']+)["']/i) || r.body.match(/name=["']token["'][^>]*value=["']([^"']+)["']/i);
    if(!idM || !tokM) return { ok: false, message: '未找到站内收藏令牌，请在官方页操作' };
    var on = /js-favoriteBtn[^>]*\bactive\b|\bactive\b[^>]*js-favoriteBtn/i.test(r.body);
    var pr = postForm(base() + '/video/favourite', { toggle: on ? 0 : 1, id: idM[1], token: decodeHtml(tokM[1]) }, { auth: true, ref: videoUrl });
    if(!pr.ok) return { ok: false, message: '站内收藏请求失败' };
    try{
      var j = JSON.parse(pr.body);
      if(j && j.success === false) return { ok: false, message: j.message || '站内收藏失败' };
    }catch(e){}
    return { ok: true, on: !on, message: on ? '已取消站内收藏' : '已加入站内收藏' };
  }

  function toggleOnlineSubscribe(profileUrl){
    if(!accountReady()) return { ok: false, message: '请先登录并同步 X5 会话' };
    var r = fetchHtml(profileUrl, { auth: true, force: true, ttl: 0 });
    if(!r.ok) return { ok: false, message: '读取创作者页失败' };
    var m = r.body.match(/<(?:button|a)\b[^>]*(?:data-subscribe-url|data-unsubscribe-url)[^>]*>/i);
    if(!m) return { ok: false, web: true, message: '未识别到订阅按钮，请打开官方主页操作' };
    var tag = m[0];
    var on = attr(tag, 'data-subscribed') === '1' || /\bsubscribed\b/i.test(tag);
    var target = absUrl(on ? attr(tag, 'data-unsubscribe-url') : attr(tag, 'data-subscribe-url'), profileUrl);
    if(!target) return { ok: false, web: true, message: '订阅地址无效，请在官方主页操作' };
    var rr = fetchHtml(target, { auth: true, raw: true, force: true, ttl: 0, ref: profileUrl });
    return rr.ok ? { ok: true, on: !on, message: on ? '已取消订阅' : '已订阅创作者' } : { ok: false, message: '订阅操作失败' };
  }

  /* ============================================================================
   * 19 CLEAN PAGES (Pornhub Warm-Orange #FF9000 Aesthetic)
   * ============================================================================ */
  function home(){
    setPageTitle('Pornhub');
    var d = [], p = pageNo(), ready = accountReady();
    var mode = getMyVar('ph_home_mode', ready ? 'recommended' : 'hot');
    if(!ready && (mode === 'recommended' || mode === 'feed')) mode = 'hot';
    var period = getMyVar('ph_home_period', 'a');

    if(p === 1){
      var navs = [
        ['分类', 'categories', pageUrl('pornhubCategories', {})],
        ['创作者', 'creators', pageUrl('pornhubCreators', {})],
        ['片单', 'playlists', pageUrl('pornhubPlaylists', {})],
        ['收藏', 'library', pageUrl('pornhubLibrary', {})],
        ['我的', 'account', pageUrl('pornhubAccount', {})]
      ];
      for(var ni = 0; ni < navs.length; ni++){
        d.push({
          title: navs[ni][0],
          pic_url: localIcon(navs[ni][1]),
          img: localIcon(navs[ni][1]),
          col_type: 'icon_5',
          url: navs[ni][2],
          extra: { lineVisible: false }
        });
      }
      d.push({
        title: '🔍  搜索视频、创作者、标签或片单',
        col_type: 'text_center_1',
        url: pageUrl('pornhubSearchHub', {}),
        extra: { lineVisible: false, backgroundColor: SEARCH_BG }
      });

      var tabs = [];
      if(ready){
        tabs.push(['为你推荐', 'recommended'], ['订阅动态', 'feed']);
      }
      tabs.push(['热门', 'hot'], ['最新', 'newest'], ['最多观看', 'viewed'], ['最高评分', 'rated'], ['精选长片', 'longest']);
      for(var ti = 0; ti < tabs.length; ti++){
        d.push(tab(tabs[ti][0], mode === tabs[ti][1], $('#noLoading#').lazyRule(function(v){
          putMyVar('ph_home_mode', v);
          refreshPage(false);
          return 'hiker://empty';
        }, tabs[ti][1])));
      }
      d.push(tab('短视频', false, pageUrl('pornhubShorts', {})));
      d.push(tab('GIF动图', false, pageUrl('pornhubGifs', {})));

      if(mode === 'hot' || mode === 'viewed' || mode === 'rated'){
        var periods = [['全部时间', 'a'], ['今日', 't'], ['本周', 'w'], ['本月', 'm']];
        for(var pi = 0; pi < periods.length; pi++){
          d.push(tab(periods[pi][0], period === periods[pi][1], $('#noLoading#').lazyRule(function(v){
            putMyVar('ph_home_period', v);
            refreshPage(false);
            return 'hiker://empty';
          }, periods[pi][1]), 'flex_button'));
        }
      }

      var labelMap = { recommended: '为你推荐', feed: '订阅动态', hot: '当前热门', newest: '最新发布', viewed: '最多观看', rated: '最高评分', longest: '精选长片' };
      section(d, (labelMap[mode] || '当前热门') + ' · ' + base().replace(/^https?:\/\//, ''), pageUrl('pornhubSettings', {}));
    }

    var res = fetchVideoFeed(mode, period, p);
    renderVideos(d, res.items);
    if(!res.items.length && p === 1){
      emptyBox(d, '暂无视频内容', res.error || '请检查代理/网络，或在右上设置切换中文站/国际站。', res.url);
    }
    setResult(d);
  }

  function detail(){
    var u = clean(param('ph_u', '') || param('u', '')), seedTitle = clean(param('ph_n', '') || param('n', '视频详情'));
    setPageTitle(seedTitle || '视频详情');
    var d = [];
    if(!u){
      emptyBox(d, '缺少视频地址', '请从列表重新进入。');
      setResult(d);
      return;
    }
    var r = fetchHtml(u, { auth: accountReady(), ttl: 120000, ref: base() + '/' });
    if(!r.ok){
      emptyBox(d, '视频详情加载失败', r.error || '原站可能返回验证页或网络异常', u);
      setResult(d);
      return;
    }
    var v = parseDetail(r.body, u);
    setPageTitle(v.title);
    var descLine = [v.duration, v.rating ? ('好评 ' + v.rating) : '', v.views ? (v.views + ' 次观看') : '', v.date].filter(Boolean).join(' · ');
    Store.addRecent(KEYS.history, { type: 'video', url: u, title: v.title, cover: v.cover, desc: descLine, time: now() }, 100);

    d.push({
      title: '',
      pic_url: imgWithRef(v.cover, u),
      img: imgWithRef(v.cover, u),
      col_type: 'pic_1_full',
      url: playLazy(u, ''),
      extra: { lineVisible: false }
    });
    d.push({
      title: v.title,
      desc: descLine,
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    var topQ = (v.sources.length && v.sources[0].quality) ? (v.sources[0].quality + 'P') : '';
    d.push({
      title: '▶ 立即播放' + (topQ ? (' · ' + topQ) : ''),
      desc: v.sources.length ? ('共 ' + v.sources.length + ' 档画质 · 点击立即播放') : '点击智能提取播放',
      col_type: 'text_center_1',
      url: playLazy(u, ''),
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });

    // Direct quality picker pills
    var i;
    for(i = 0; i < v.sources.length; i++){
      var qLabel = v.sources[i].quality ? (v.sources[i].quality + 'P') : v.sources[i].name;
      d.push(tab(qLabel, prefQuality() === String(v.sources[i].quality), playLazy(u, String(v.sources[i].quality || ''))));
    }
    if(v.mp4RemoteUrl) d.push(tab('MP4', false, playLazy(u, 'mp4')));
    d.push(tab('原页', false, 'web://' + u));

    // 4-icon action bar
    var isFav = Store.has(KEYS.favVideo, u);
    var curGrp = isFav ? favGroupOf('video', u) : '';
    d.push({
      title: isFav ? (curGrp === DEFAULT_GROUP ? '已收藏' : ('收藏·' + curGrp)) : '本地收藏',
      pic_url: localIcon('library'),
      img: localIcon('library'),
      col_type: 'icon_small_4',
      url: toggleLocalFavLazy('video', { type: 'video', url: u, title: v.title, cover: v.cover, desc: descLine, time: now() }),
      extra: { lineVisible: false }
    });
    d.push({
      title: '站内收藏',
      pic_url: localIcon('account'),
      img: localIcon('account'),
      col_type: 'icon_small_4',
      url: $('#noLoading#').lazyRule(function(vu){
        try{ var res = $.require('pornhub').toggleOnlineFavorite(vu); return 'toast://' + res.message; }catch(e){ return 'toast://操作失败'; }
      }, u),
      extra: { lineVisible: false }
    });
    d.push({
      title: '复制链接',
      pic_url: localIcon('copy'),
      img: localIcon('copy'),
      col_type: 'icon_small_4',
      url: $('#noLoading#').lazyRule(function(vu){
        try{ if(typeof setClipBoard === 'function') setClipBoard(vu); else if(typeof copy === 'function') copy(vu); }catch(e){}
        return 'toast://已复制视频链接';
      }, u),
      extra: { lineVisible: false }
    });
    d.push({
      title: '官方网页',
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'icon_small_4',
      url: 'web://' + u,
      extra: { lineVisible: false }
    });

    if(v.creator){
      d.push(renderPersonCard(v.creator));
    }

    var tabKey = 'ph_detail_tab_' + hash(u);
    var curTab = getMyVar(tabKey, 'intro');
    d.push(tab('简介与推荐', curTab === 'intro', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'intro'); refreshPage(false); return 'hiker://empty'; }, tabKey), 'flex_button'));
    d.push(tab('评论' + (v.commentCount ? (' (' + v.commentCount + ')') : ''), curTab === 'comments', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'comments'); refreshPage(false); return 'hiker://empty'; }, tabKey), 'flex_button'));

    if(curTab === 'comments'){
      if(v.comments.length){
        for(i = 0; i < v.comments.length; i++){
          var c = v.comments[i];
          var cav = imgWithRef(c.avatar, u) || localIcon('account');
          d.push({
            title: c.author,
            desc: [c.time, c.likes ? ('👍 ' + c.likes) : ''].filter(Boolean).join(' · '),
            pic_url: cav,
            img: cav,
            col_type: 'avatar',
            url: 'hiker://empty',
            extra: { lineVisible: false }
          });
          d.push({ title: c.content, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
        }
        d.push({ title: '打开独立评论页查看更多', col_type: 'text_center_1', url: pageUrl('pornhubComments', { u: u }), extra: { lineVisible: false } });
      } else {
        emptyBox(d, '暂未解析到评论', '评论可能由官方页面动态加载。', u);
      }
    } else {
      if(v.desc){
        d.push({ title: v.desc, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
      }
      if(v.categories.length){
        section(d, '分类');
        for(i = 0; i < v.categories.length; i++){
          d.push({ title: v.categories[i].name, col_type: 'flex_button', url: pageUrl('pornhubCategory', { u: v.categories[i].url, n: v.categories[i].name }), extra: { lineVisible: false } });
        }
      }
      if(v.tags.length){
        section(d, '标签');
        for(i = 0; i < v.tags.length; i++){
          d.push({ title: v.tags[i].name, col_type: 'flex_button', url: pageUrl('pornhubSearch', { word: v.tags[i].name }), extra: { lineVisible: false } });
        }
      }
      if(v.related.length){
        section(d, '相关推荐 (' + v.related.length + ')');
        renderVideos(d, v.related);
      }
    }
    setResult(d);
  }

  function comments(){
    var u = clean(param('ph_u', '') || param('u', '')), d = [];
    setPageTitle('评论');
    if(!u){ emptyBox(d, '缺少视频地址'); setResult(d); return; }
    var r = fetchHtml(u, { auth: accountReady(), ttl: 90000 });
    var list = r.ok ? parseComments(r.body, u) : [];
    if(list.length){
      section(d, '精选评论 (' + list.length + ')');
      for(var i = 0; i < list.length; i++){
        var c = list[i];
        var cav = imgWithRef(c.avatar, u) || localIcon('account');
        d.push({ title: c.author, desc: [c.time, c.likes ? ('👍 ' + c.likes) : ''].filter(Boolean).join(' · '), pic_url: cav, img: cav, col_type: 'avatar', url: 'hiker://empty', extra: { lineVisible: false } });
        d.push({ title: c.content, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
      }
    } else {
      emptyBox(d, '暂未解析到评论', r.error || '原站可能动态加载评论。', u);
    }
    setResult(d);
  }

  function categories(){
    setPageTitle('分类浏览');
    var d = [], grp = getMyVar('ph_cat_group', 'straight'), showAll = getMyVar('ph_cat_all', '0') === '1';
    var tabs = [['异性恋', 'straight'], ['女同', 'lesbian'], ['男同', 'gay']];
    var i;
    for(i = 0; i < tabs.length; i++){
      d.push(tab(tabs[i][0], grp === tabs[i][1], $('#noLoading#').lazyRule(function(v){
        putMyVar('ph_cat_group', v); refreshPage(false); return 'hiker://empty';
      }, tabs[i][1]), 'flex_button'));
    }
    var res = fetchCategories();
    var withCover = [], all = [];
    for(i = 0; i < res.items.length; i++){
      var it = res.items[i];
      if(it.group !== grp) continue;
      all.push(it);
      if(it.cover) withCover.push(it);
    }
    if(withCover.length){
      section(d, '热门图文分类 (' + Math.min(withCover.length, 12) + ')');
      for(i = 0; i < withCover.length && i < 12; i++){
        d.push(renderCategoryFavCard(withCover[i], 'movie_3'));
      }
    }
    section(d, '全部中文标签 (' + all.length + ')');
    var limit = showAll ? all.length : Math.min(24, all.length);
    for(i = 0; i < limit; i++){
      d.push(renderCategoryFavCard(all[i], 'flex_button'));
    }
    if(all.length > 24){
      d.push({
        title: showAll ? '收起标签' : ('展开全部 ' + all.length + ' 个分类'),
        col_type: 'text_center_1',
        url: $('#noLoading#').lazyRule(function(cur){ putMyVar('ph_cat_all', cur ? '0' : '1'); refreshPage(false); return 'hiker://empty'; }, showAll),
        extra: { lineVisible: false }
      });
    }
    if(!all.length) emptyBox(d, '暂未获取到分类', res.error || '', res.url);
    setResult(d);
  }

  function category(){
    var rawUrl = clean(param('ph_u', '') || param('u', base() + '/video'));
    var title = clean(param('ph_n', '') || param('n', '分类'));
    var catImg = clean(param('ph_im', '') || param('im', ''));
    setPageTitle(title);
    var d = [], p = pageNo();
    var order = getMyVar('ph_cat_order', 'ht');
    var period = getMyVar('ph_cat_period', 'a');
    var prod = getMyVar('ph_cat_prod', '');
    var hd = getMyVar('ph_cat_hd', '');

    if(p === 1){
      var isCatFav = Store.has(KEYS.favCategory, rawUrl);
      var catGrp = isCatFav ? favGroupOf('category', rawUrl) : '';
      d.push({
        title: isCatFav ? ('★ 已收藏此分类' + (catGrp && catGrp !== DEFAULT_GROUP ? (' · ' + catGrp) : '')) : ('☆ 收藏此分类：' + title),
        col_type: 'text_center_1',
        url: toggleLocalFavLazy('category', { type: 'category', url: rawUrl, title: title, cover: catImg, desc: '分类', time: now() }),
        extra: { lineVisible: false, backgroundColor: isCatFav ? SEARCH_BG : IDLE }
      });
      var os = [['热门', 'ht'], ['最新', 'cm'], ['最多观看', 'mv'], ['最高评分', 'tr'], ['最长', 'lg']];
      var i;
      for(i = 0; i < os.length; i++){
        d.push(tab(os[i][0], order === os[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_cat_order', v); refreshPage(false); return 'hiker://empty'; }, os[i][1])));
      }
      if(order === 'ht' || order === 'mv' || order === 'tr'){
        var ps = [['全部时间', 'a'], ['今日', 't'], ['本周', 'w'], ['本月', 'm']];
        for(i = 0; i < ps.length; i++){
          d.push(tab(ps[i][0], period === ps[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_cat_period', v); refreshPage(false); return 'hiker://empty'; }, ps[i][1]), 'flex_button'));
        }
      }
      var opts = [['全部制作', 'prod', ''], ['专业', 'prod', 'professional'], ['自制', 'prod', 'homemade']];
      for(i = 0; i < opts.length; i++){
        d.push(tab(opts[i][0], prod === opts[i][2], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_cat_prod', v); refreshPage(false); return 'hiker://empty'; }, opts[i][2]), 'flex_button'));
      }
      d.push(tab(hd ? '✓ 仅HD' : '仅HD', !!hd, $('#noLoading#').lazyRule(function(cur){ putMyVar('ph_cat_hd', cur ? '' : '1'); refreshPage(false); return 'hiker://empty'; }, !!hd), 'flex_button'));
    }

    var target = setQueryParam(rawUrl, 'o', order);
    if(order === 'ht' || order === 'mv' || order === 'tr') target = setQueryParam(target, 't', period === 'a' ? '' : period);
    else target = setQueryParam(target, 't', '');
    target = setQueryParam(target, 'p', prod);
    target = setQueryParam(target, 'hd', hd);
    target = queryPage(target, p);

    var r = fetchHtml(target, { ttl: 120000 });
    var items = r.ok ? parseVideos(r.body, target) : [];
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '该分类暂无内容', r.error || '可尝试调整筛选条件。', target);
    setResult(d);
  }

  function creators(){
    setPageTitle('创作者');
    var d = [], p = pageNo();
    var kind = getMyVar('ph_creator_kind', 'pornstars');
    var sort = getMyVar('ph_creator_sort', '');
    var kw = clean(param('word', ''));
    if(p === 1){
      var kinds = [['演员', 'pornstars'], ['模特', 'models'], ['频道', 'channels'], ['用户', 'users']];
      var i;
      for(i = 0; i < kinds.length; i++){
        d.push(tab(kinds[i][0], kind === kinds[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_creator_kind', v); refreshPage(false); return 'hiker://empty'; }, kinds[i][1]), 'flex_button'));
      }
      if(kind !== 'users'){
        var sorts = [['热门', ''], ['最多观看', 'mv'], ['最受欢迎', 't'], ['最多订阅', 'ms']];
        for(i = 0; i < sorts.length; i++){
          d.push(tab(sorts[i][0], sort === sorts[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_creator_sort', v); refreshPage(false); return 'hiker://empty'; }, sorts[i][1])));
        }
      }
      d.push({
        title: '搜索',
        desc: '输入创作者名字…',
        col_type: 'input',
        url: $.toString(function(){
          var v = String(input || '').trim();
          return 'hiker://page/pornhubCreators?page=fypage&rule=&simple=true&word=' + encodeURIComponent(v);
        }),
        extra: { defaultValue: kw || '', titleVisible: true, backgroundColor: SEARCH_BG }
      });
    }
    var u = '';
    if(kw){
      u = kind === 'users' ? (base() + '/user/search?username=' + enc(kw)) : (base() + '/pornstars/search?search=' + enc(kw));
    } else if(kind === 'models'){
      u = base() + '/model' + (sort ? ('?o=' + enc(sort)) : '');
    } else if(kind === 'channels'){
      u = base() + '/channels' + (sort ? ('?o=' + enc(sort)) : '');
    } else if(kind === 'users'){
      u = base() + '/user/search';
    } else {
      u = base() + '/pornstars' + (sort ? ('?o=' + enc(sort)) : '');
    }
    u = queryPage(u, p);
    var r = fetchHtml(u, { auth: accountReady(), ttl: 300000 });
    var tp = kw ? '' : (kind === 'models' ? 'model' : kind === 'channels' ? 'channel' : kind === 'users' ? 'user' : 'pornstar');
    var list = r.ok ? parseCreators(r.body, u, tp) : [];
    if(r.ok && list.length < 5 && tp && tp !== 'user') list = parseCreators(r.body, u, '');
    for(var j = 0; j < list.length; j++) d.push(renderPersonCard(list[j]));
    if(!list.length && p === 1) emptyBox(d, '暂未识别到创作者', r.error || '可切换分类或使用搜索。', u);
    setResult(d);
  }

  function creator(){
    var u = clean(param('ph_u', '') || param('u', '')), seedName = clean(param('ph_n', '') || param('n', '创作者'));
    setPageTitle(seedName);
    var d = [], p = pageNo();
    if(!u){ emptyBox(d, '缺少创作者地址'); setResult(d); return; }
    var target = p > 1 ? queryPage(u.replace(/\/+$/, '') + '/videos', p) : u;
    var r = fetchHtml(target, { auth: accountReady(), ttl: 300000 });
    if(!r.ok){ emptyBox(d, '创作者主页加载失败', r.error || '', target); setResult(d); return; }
    var x = parseCreatorDetail(r.body, u);
    if(p === 1){
      setPageTitle(x.name);
      var avPic = imgWithRef(x.avatar, u) || localIcon('creators');
      var shortDesc = [zhPersonType(x.personType), x.videos.length ? (x.videos.length + ' 部作品') : ''].filter(Boolean).join(' · ');
      d.push({ title: x.name, desc: shortDesc, pic_url: avPic, img: avPic, col_type: 'avatar', url: 'hiker://empty', extra: { lineVisible: false } });
      if(x.bio){
        d.push({ title: x.bio, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
      }
      var isFav = Store.has(KEYS.favPerson, u);
      d.push({
        title: isFav ? '已收藏' : '本地收藏',
        pic_url: localIcon('library'),
        img: localIcon('library'),
        col_type: 'icon_small_4',
        url: toggleLocalFavLazy('person', { type: 'person', url: u, title: x.name, cover: x.avatar, desc: zhPersonType(x.personType), time: now() }),
        extra: { lineVisible: false }
      });
      d.push({
        title: '站内订阅',
        pic_url: localIcon('account'),
        img: localIcon('account'),
        col_type: 'icon_small_4',
        url: $('#noLoading#').lazyRule(function(pu){
          try{ var rs = $.require('pornhub').toggleOnlineSubscribe(pu); return rs.web ? ('web://' + pu) : ('toast://' + rs.message); }catch(e){ return 'toast://操作失败'; }
        }, u),
        extra: { lineVisible: false }
      });
      d.push({
        title: '复制主页',
        pic_url: localIcon('copy'),
        img: localIcon('copy'),
        col_type: 'icon_small_4',
        url: $('#noLoading#').lazyRule(function(vu){
          try{ if(typeof setClipBoard === 'function') setClipBoard(vu); else if(typeof copy === 'function') copy(vu); }catch(e){}
          return 'toast://已复制主页链接';
        }, u),
        extra: { lineVisible: false }
      });
      d.push({
        title: '官方主页',
        pic_url: localIcon('logo'),
        img: localIcon('logo'),
        col_type: 'icon_small_4',
        url: 'web://' + u,
        extra: { lineVisible: false }
      });
      section(d, '作品 (' + x.videos.length + ')');
    }
    renderVideos(d, x.videos);
    if(!x.videos.length && p === 1) emptyBox(d, '暂无公开作品', '', u);
    setResult(d);
  }

  function shorts(){
    setPageTitle('Shorts 短视频');
    var d = [], p = pageNo();
    var u = queryPage(base() + '/shorties', p);
    var r = fetchHtml(u, { ttl: 120000 });
    var items = r.ok ? parseShorts(r.body, u) : [];
    if(p === 1){
      section(d, 'Shorts 竖屏短视频（点击直接秒播 HLS）', items.length ? '' : '');
    }
    for(var i = 0; i < items.length; i++) d.push(renderShortCard(items[i]));
    if(!items.length && p === 1) emptyBox(d, 'Shorts 加载失败', r.error || '原站结构可能变动。', u);
    setResult(d);
  }

  function playlists(){
    setPageTitle('精选片单');
    var d = [], p = pageNo(), order = getMyVar('ph_pl_order', 'ht');
    if(p === 1){
      var os = [['热门', 'ht'], ['最新', 'mr'], ['最多观看', 'mv'], ['最高评分', 'tr']];
      for(var i = 0; i < os.length; i++){
        d.push(tab(os[i][0], order === os[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_pl_order', v); refreshPage(false); return 'hiker://empty'; }, os[i][1]), 'flex_button'));
      }
    }
    var u = queryPage(base() + '/playlists' + (order && order !== 'ht' ? ('?o=' + enc(order)) : ''), p);
    var r = fetchHtml(u, { ttl: 240000 });
    var items = r.ok ? parsePlaylists(r.body, u) : [];
    for(var j = 0; j < items.length; j++) d.push(renderPlaylistCard(items[j]));
    if(!items.length && p === 1) emptyBox(d, '暂未获取到片单', r.error || '', u);
    setResult(d);
  }

  function playlist(){
    var u = clean(param('ph_u', '') || param('u', '')), seedTitle = clean(param('ph_n', '') || param('n', '片单')), seedImg = clean(param('ph_im', '') || param('im', ''));
    setPageTitle(seedTitle);
    var d = [], p = pageNo();
    if(!u){ emptyBox(d, '缺少片单地址'); setResult(d); return; }
    var first = fetchHtml(u, { auth: accountReady(), ttl: 240000 });
    if(!first.ok){ emptyBox(d, '片单加载失败', first.error || '', u); setResult(d); return; }
    var title = clean((meta(first.body, 'og:title') || seedTitle).replace(/\s*[-|｜]\s*Pornhub.*$/i, ''));
    var cover = meta(first.body, 'og:image') || seedImg;
    var ct = parsePlaylistContract(first.body, u);
    var html = first.body;
    if(p > 1){
      if(!ct.id || !ct.token || p > ct.pages){ setResult(d); return; }
      var chunk = fetchHtml(base() + '/playlist/viewChunked?id=' + enc(ct.id) + '&page=' + p + '&token=' + enc(ct.token), { auth: accountReady(), ref: u, ttl: 180000 });
      html = chunk.ok ? chunk.body : '';
    }
    if(p === 1){
      setPageTitle(title);
      d.push({
        title: title,
        desc: ct.count ? ('共 ' + ct.count + ' 个视频 · ' + ct.pages + ' 页') : '公开片单',
        pic_url: imgWithRef(cover, u),
        img: imgWithRef(cover, u),
        col_type: 'movie_1_left_pic',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
      var isFav = Store.has(KEYS.favPlaylist, u);
      d.push({
        title: isFav ? '已收藏' : '本地收藏',
        pic_url: localIcon('library'),
        img: localIcon('library'),
        col_type: 'icon_small_2',
        url: toggleLocalFavLazy('collection', { type: 'collection', url: u, title: title, cover: cover, desc: ct.count ? (ct.count + ' 个视频') : '片单', time: now() }),
        extra: { lineVisible: false }
      });
      d.push({ title: '官方片单', pic_url: localIcon('logo'), img: localIcon('logo'), col_type: 'icon_small_2', url: 'web://' + u, extra: { lineVisible: false } });
    }
    var videos = parseVideos(html, u);
    renderVideos(d, videos);
    if(!videos.length && p === 1) emptyBox(d, '暂未解析到片单视频', '', u);
    setResult(d);
  }

  function gifs(){
    setPageTitle('GIF 动图');
    var d = [], p = pageNo(), order = getMyVar('ph_gif_order', 'ht'), kw = clean(param('word', ''));
    if(p === 1){
      var os = [['热门', 'ht'], ['最新', 'mr'], ['最多观看', 'mv']];
      for(var i = 0; i < os.length; i++){
        d.push(tab(os[i][0], order === os[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_gif_order', v); refreshPage(false); return 'hiker://empty'; }, os[i][1]), 'flex_button'));
      }
      d.push({
        title: '搜索',
        desc: '输入 GIF 关键词…',
        col_type: 'input',
        url: $.toString(function(){
          var v = String(input || '').trim();
          return 'hiker://page/pornhubGifs?page=fypage&rule=&simple=true&word=' + encodeURIComponent(v);
        }),
        extra: { defaultValue: kw || '', titleVisible: true, backgroundColor: SEARCH_BG }
      });
    }
    var u = kw ? (base() + '/gifs/search?search=' + enc(kw) + (order && order !== 'ht' ? ('&o=' + enc(order)) : '')) : (base() + '/gifs' + (order && order !== 'ht' ? ('?o=' + enc(order)) : ''));
    u = queryPage(u, p);
    var r = fetchHtml(u, { ttl: 240000 });
    var items = r.ok ? parseGifs(r.body, u) : [];
    for(var j = 0; j < items.length; j++) d.push(renderGifCard(items[j]));
    if(!items.length && p === 1) emptyBox(d, '暂无 GIF 内容', r.error || '', u);
    setResult(d);
  }

  function searchHub(){
    setPageTitle('搜索中心');
    var d = [];
    d.push({
      title: '搜索',
      desc: '输入关键词搜索视频、创作者、GIF 或片单…',
      col_type: 'input',
      url: $.toString(function(){
        var q = String(input || '').trim();
        if(!q) return 'toast://请输入关键词';
        return 'hiker://page/pornhubSearch?page=fypage&rule=&simple=true&word=' + encodeURIComponent(q);
      }),
      extra: { defaultValue: '', titleVisible: true, backgroundColor: SEARCH_BG }
    });
    var hist = Store.searchHist();
    if(hist.length){
      section(d, '最近搜索');
      for(var i = 0; i < hist.length; i++){
        d.push({ title: hist[i], col_type: 'flex_button', url: pageUrl('pornhubSearch', { word: hist[i] }), extra: { lineVisible: false } });
      }
      d.push({
        title: '清空记录',
        col_type: 'flex_button',
        url: $('#noLoading#').lazyRule(function(){ $.require('pornhub').clearSearch(); refreshPage(false); return 'toast://已清空搜索记录'; }),
        extra: { lineVisible: false }
      });
    }
    var cats = fetchCategories().items.slice(0, 14);
    if(cats.length){
      section(d, '热门中文分类');
      for(var j = 0; j < cats.length; j++){
        d.push({ title: cats[j].name, col_type: 'flex_button', url: pageUrl('pornhubCategory', { u: cats[j].url, n: cats[j].name }), extra: { lineVisible: false } });
      }
    }
    setResult(d);
  }

  function search(){
    var kw = clean(param('word', '') || param('q', '') || (typeof MY_KEYWORD === 'undefined' ? '' : MY_KEYWORD));
    setPageTitle(kw ? ('搜索 · ' + kw) : '搜索');
    var d = [], p = pageNo();
    if(!kw){
      searchHub();
      return;
    }
    if(p === 1) Store.pushSearch(kw);
    var scope = getMyVar('ph_s_scope', 'video');
    var order = getMyVar('ph_s_order', '');
    var prod = getMyVar('ph_s_prod', '');
    var dur = getMyVar('ph_s_dur', 'all');
    var hd = getMyVar('ph_s_hd', '');

    if(p === 1){
      d.push({
        title: '搜索',
        desc: '输入关键词搜索视频、创作者、GIF 或片单…',
        col_type: 'input',
        url: $.toString(function(){
          var q = String(input || '').trim();
          if(!q) return 'toast://请输入关键词';
          return 'hiker://page/pornhubSearch?page=fypage&rule=&simple=true&word=' + encodeURIComponent(q);
        }),
        extra: { defaultValue: kw || '', titleVisible: true, backgroundColor: SEARCH_BG }
      });
      var scopes = [['视频', 'video'], ['创作者', 'creator'], ['GIF', 'gif'], ['片单', 'playlist']];
      var i;
      for(i = 0; i < scopes.length; i++){
        d.push(tab(scopes[i][0], scope === scopes[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_s_scope', v); refreshPage(false); return 'hiker://empty'; }, scopes[i][1]), 'flex_button'));
      }
      if(scope === 'video'){
        var os = [['相关', ''], ['最新', 'mr'], ['最多观看', 'mv'], ['最高评分', 'tr']];
        for(i = 0; i < os.length; i++){
          d.push(tab(os[i][0], order === os[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_s_order', v); refreshPage(false); return 'hiker://empty'; }, os[i][1])));
        }
        var ps = [['全部', ''], ['专业', 'professional'], ['自制', 'homemade']];
        for(i = 0; i < ps.length; i++){
          d.push(tab(ps[i][0], prod === ps[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_s_prod', v); refreshPage(false); return 'hiker://empty'; }, ps[i][1])));
        }
        var ds = [['不限时长', 'all'], ['<10分', 'lt10'], ['10-20分', '10_20'], ['20+分', '20p']];
        for(i = 0; i < ds.length; i++){
          d.push(tab(ds[i][0], dur === ds[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('ph_s_dur', v); refreshPage(false); return 'hiker://empty'; }, ds[i][1])));
        }
        d.push(tab(hd ? '✓HD' : '仅HD', !!hd, $('#noLoading#').lazyRule(function(cur){ putMyVar('ph_s_hd', cur ? '' : '1'); refreshPage(false); return 'hiker://empty'; }, !!hd)));
      }
    }

    if(scope === 'creator'){
      var cu = queryPage(base() + '/pornstars/search?search=' + enc(kw), p);
      var cr = fetchHtml(cu, { ttl: 180000 });
      var cl = cr.ok ? parseCreators(cr.body, cu, '') : [];
      for(var ci = 0; ci < cl.length; ci++) d.push(renderPersonCard(cl[ci]));
      if(!cl.length && p === 1) emptyBox(d, '未找到相关创作者', cr.error || '', cu);
    } else if(scope === 'gif'){
      var gu = queryPage(base() + '/gifs/search?search=' + enc(kw), p);
      var gr = fetchHtml(gu, { ttl: 180000 });
      var gl = gr.ok ? parseGifs(gr.body, gu) : [];
      for(var gi = 0; gi < gl.length; gi++) d.push(renderGifCard(gl[gi]));
      if(!gl.length && p === 1) emptyBox(d, '未找到相关 GIF', gr.error || '', gu);
    } else if(scope === 'playlist'){
      var pu = queryPage(base() + '/playlists?search=' + enc(kw), p);
      var pr = fetchHtml(pu, { ttl: 180000 });
      var pl = pr.ok ? parsePlaylists(pr.body, pu) : [];
      for(var pi = 0; pi < pl.length; pi++) d.push(renderPlaylistCard(pl[pi]));
      if(!pl.length && p === 1) emptyBox(d, '未找到相关片单', pr.error || '', pu);
    } else {
      var vu = base() + '/video/search?search=' + enc(kw);
      if(order) vu += '&o=' + enc(order);
      if(prod) vu += '&p=' + enc(prod);
      if(hd) vu += '&hd=1';
      if(dur === 'lt10') vu += '&max_duration=10';
      else if(dur === '10_20') vu += '&min_duration=10&max_duration=20';
      else if(dur === '20p') vu += '&min_duration=20';
      vu = queryPage(vu, p);
      var vr = fetchHtml(vu, { ttl: 120000 });
      var vl = vr.ok ? parseVideos(vr.body, vu) : [];
      renderVideos(d, vl);
      if(!vl.length && p === 1) emptyBox(d, '未找到匹配视频', vr.error || '请尝试更换关键词或放宽筛选。', vu);
    }
    setResult(d);
  }

  function library(){
    setPageTitle('收藏库');
    var d = [], tabName = getMyVar('ph_lib_tab', 'video'), managing = getMyVar('ph_lib_manage', '') === '1';
    var selGrp = getMyVar('ph_lib_grp_' + tabName, '全部');
    var tabs = [
      ['影片', 'video', Store.list(KEYS.favVideo).length],
      ['创作者', 'person', Store.list(KEYS.favPerson).length],
      ['片单', 'collection', Store.list(KEYS.favPlaylist).length],
      ['分类', 'category', Store.list(KEYS.favCategory).length],
      ['足迹', 'history', Store.list(KEYS.history).length]
    ];
    var i;
    for(i = 0; i < tabs.length; i++){
      d.push(tab(tabs[i][0] + ' (' + tabs[i][2] + ')', tabName === tabs[i][1], $('#noLoading#').lazyRule(function(v){
        putMyVar('ph_lib_tab', v); putMyVar('ph_lib_manage', ''); refreshPage(false); return 'hiker://empty';
      }, tabs[i][1]), 'scroll_button'));
    }

    var isFavTab = tabName !== 'history';
    var key = isFavTab ? favKeyOf(tabName) : KEYS.history;
    var allList = Store.list(key);
    var groups = isFavTab ? getFavGroups(tabName) : [];
    if(isFavTab && selGrp !== '全部' && groups.indexOf(selGrp) < 0){
      selGrp = '全部';
      putMyVar('ph_lib_grp_' + tabName, '全部');
    }

    if(isFavTab){
      var gCounts = {}, gName;
      for(i = 0; i < allList.length; i++){
        gName = clean(allList[i] && allList[i].group) || DEFAULT_GROUP;
        gCounts[gName] = (gCounts[gName] || 0) + 1;
      }
      d.push(tab('全部 (' + allList.length + ')', selGrp === '全部', $('#noLoading#').lazyRule(function(t){
        putMyVar('ph_lib_grp_' + t, '全部'); refreshPage(false); return 'hiker://empty';
      }, tabName)));
      for(i = 0; i < groups.length; i++){
        d.push(tab(groups[i] + ' (' + (gCounts[groups[i]] || 0) + ')', selGrp === groups[i], $('#noLoading#').lazyRule(function(t, g){
          putMyVar('ph_lib_grp_' + t, g); refreshPage(false); return 'hiker://empty';
        }, tabName, groups[i])));
      }
      d.push(tab('+ 新建分组', false, $('').input(function(t){
        var nm = String(input || '').trim();
        if(!nm) return 'hiker://empty';
        var rs = $.require('pornhub').addFavGroup(t, nm);
        if(rs.ok) putMyVar('ph_lib_grp_' + t, rs.name);
        refreshPage(false);
        return 'toast://' + rs.message;
      }, tabName)));
    }

    var list = [];
    for(i = 0; i < allList.length; i++){
      var item = allList[i];
      if(!item) continue;
      if(!isFavTab || selGrp === '全部' || (clean(item.group) || DEFAULT_GROUP) === selGrp){
        list.push(item);
      }
    }

    d.push({
      title: managing ? '完成管理' : ('管理 / 移动分组 (' + list.length + ')'),
      col_type: 'text_center_1',
      url: $('#noLoading#').lazyRule(function(cur){ putMyVar('ph_lib_manage', cur ? '' : '1'); refreshPage(false); return 'hiker://empty'; }, managing),
      extra: { lineVisible: false }
    });

    if(managing){
      if(isFavTab && selGrp !== '全部' && selGrp !== DEFAULT_GROUP){
        d.push({
          title: '重命名分组「' + selGrp + '」',
          col_type: 'text_2',
          url: $(selGrp).input(function(t, oldG){
            var nm = String(input || '').trim();
            if(!nm) return 'hiker://empty';
            var rs = $.require('pornhub').renameFavGroup(t, oldG, nm);
            if(rs.ok) putMyVar('ph_lib_grp_' + t, rs.name);
            refreshPage(false);
            return 'toast://' + rs.message;
          }, tabName, selGrp),
          extra: { lineVisible: false }
        });
        d.push({
          title: '删除分组「' + selGrp + '」',
          col_type: 'text_2',
          url: $('确定删除分组「' + selGrp + '」吗？组内收藏将归回默认收藏。').confirm(function(t, oldG){
            var rs = $.require('pornhub').deleteFavGroup(t, oldG);
            putMyVar('ph_lib_grp_' + t, '全部');
            refreshPage(false);
            return 'toast://' + rs.message;
          }, tabName, selGrp),
          extra: { lineVisible: false }
        });
      }
      if(list.length){
        d.push({
          title: '清空当前列表 (' + list.length + ')',
          col_type: 'text_center_1',
          url: $('确定清空当前列表中的 ' + list.length + ' 条记录吗？').confirm(function(k, isAll, grp){
            if(isAll){
              $.require('pornhub').clearStoreList(k);
            } else {
              $.require('pornhub').clearFavGroupItems(k, grp);
            }
            putMyVar('ph_lib_manage', '');
            refreshPage(false);
            return 'toast://已清空';
          }, key, !isFavTab || selGrp === '全部', selGrp),
          extra: { lineVisible: false }
        });
      }
    }

    if(!list.length){
      emptyBox(d, '这里还是空的', isFavTab ? '支持影片、创作者、片单、分类收藏与自定义分组归类。' : '浏览过的视频会自动保存在这里。');
      setResult(d);
      return;
    }

    for(i = 0; i < list.length; i++){
      var it = list[i];
      var grpTag = (isFavTab && selGrp === '全部' && it.group && it.group !== DEFAULT_GROUP) ? ('[' + it.group + '] ') : '';
      if(managing){
        if(isFavTab){
          d.push({
            title: '📁 ' + grpTag + (it.title || it.url),
            desc: '点击移动到其他分组 · ' + (it.desc || ''),
            col_type: 'text_1',
            url: $(groups, 2).select(function(t, u){
              var target = String(input || '');
              if(!target) return 'hiker://empty';
              $.require('pornhub').moveLocalFav(t, u, target);
              refreshPage(false);
              return 'toast://已移动至「' + target + '」';
            }, tabName, it.url),
            extra: { lineVisible: false }
          });
        }
        d.push({
          title: '🗑 删除 · ' + (it.title || it.url),
          desc: it.desc || '',
          col_type: 'text_1',
          url: $('#noLoading#').lazyRule(function(k, u){
            $.require('pornhub').removeStoreItem(k, u);
            refreshPage(false);
            return 'toast://已删除';
          }, key, it.url),
          extra: { lineVisible: false }
        });
      } else if(tabName === 'person'){
        d.push(renderPersonCard({ name: grpTag + it.title, avatar: it.cover, url: it.url, desc: it.desc }));
      } else if(tabName === 'collection'){
        d.push(renderPlaylistCard({ title: grpTag + it.title, cover: it.cover, url: it.url, desc: it.desc }));
      } else if(tabName === 'category'){
        d.push(renderCategoryFavCard({ name: grpTag + it.title, cover: it.cover, url: it.url, desc: it.desc || '已收藏分类' }, it.cover ? 'movie_3' : 'flex_button'));
      } else {
        d.push(renderVideoCard({ title: grpTag + it.title, cover: it.cover, url: it.url, duration: '', views: it.desc || '' }));
      }
    }
    setResult(d);
  }

  function login(){
    setPageTitle('官方登录');
    var d = [], ready = accountReady();
    d.push({
      title: '立即登录 Pornhub（X5 容器自动同步）',
      desc: '推荐：登录成功后自动捕获 Cookie 并返回，小程序绝不保存密码',
      pic_url: localIcon('account'),
      img: localIcon('account'),
      col_type: 'movie_1_left_pic',
      url: webViewLoginRule(),
      extra: { lineVisible: false }
    });
    d.push({
      title: '同步当前浏览器会话',
      desc: ready ? '当前已激活，点击可重新核验' : '已在浏览器登录后点此同步',
      col_type: 'text_center_1',
      url: $('#noLoading#').lazyRule(function(){
        var r = $.require('pornhub').syncWebCookie();
        refreshPage(false);
        return 'toast://' + r.message;
      }),
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });
    d.push({
      title: '在内置浏览器打开官方登录页',
      desc: '若 X5 容器异常或验证码打不开，可用此方式登录',
      pic_url: RIGHT,
      img: RIGHT,
      col_type: 'text_icon',
      url: 'web://' + base() + '/login',
      extra: { lineVisible: false }
    });
    d.push({
      title: '手动粘贴 Cookie 登录',
      desc: '高级兜底：粘贴浏览器中 pornhub.com 的完整 Cookie',
      pic_url: RIGHT,
      img: RIGHT,
      col_type: 'text_icon',
      url: $('').input(function(){
        var v = String(input || '').trim();
        if(!v) return 'toast://未输入 Cookie';
        var r = $.require('pornhub').syncWebCookie(v);
        refreshPage(false);
        return 'toast://' + r.message;
      }),
      extra: { lineVisible: false }
    });
    d.push({ title: '核对官方账号安全页', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'web://' + base() + '/user/security', extra: { lineVisible: false } });
    if(ready) d.push({ title: '前往我的账号', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('pornhubAccount', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  function account(){
    setPageTitle('我的账号');
    var d = [], ready = accountReady(), idOk = accountIdentityReady(), nm = accountName();
    d.push({
      title: ready ? (idOk ? nm : 'Pornhub 会话已连接') : '未登录账号',
      desc: ready ? (idOk ? '已手动绑定用户名，私有列表已解锁' : '点击下方绑定用户名以解锁收藏/订阅') : '点击前往 X5 官方网页登录',
      pic_url: accountAvatar() ? imgWithRef(accountAvatar(), base()) : localIcon('account'),
      img: accountAvatar() ? imgWithRef(accountAvatar(), base()) : localIcon('account'),
      col_type: 'avatar',
      url: ready ? 'hiker://empty' : pageUrl('pornhubLogin', {}),
      extra: { lineVisible: false }
    });
    if(ready){
      section(d, '账号内容');
      d.push({ title: '站内收藏', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('pornhubAccountList', { kind: 'favorites', pageTitle: '站内收藏' }), extra: { lineVisible: false } });
      d.push({ title: '站内观看历史', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('pornhubAccountList', { kind: 'history', pageTitle: '站内观看历史' }), extra: { lineVisible: false } });
      d.push({ title: '我的订阅', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('pornhubAccountList', { kind: 'subscriptions', pageTitle: '我的订阅' }), extra: { lineVisible: false } });
      d.push({
        title: idOk ? ('修改绑定用户名：' + nm) : '手动绑定用户名',
        desc: '防止 Cookie 波动读取错账号，输入官方主页用户名',
        col_type: 'text_1',
        url: $(nm).input(function(){
          var v = $.require('pornhub').setAccountName(String(input || ''));
          refreshPage(false);
          return v ? ('toast://已绑定：' + v) : 'toast://用户名无效或会话未就绪';
        }),
        extra: { lineVisible: false }
      });
      d.push({
        title: '重新同步 X5 会话',
        col_type: 'text_1',
        url: $('#noLoading#').lazyRule(function(){ var r = $.require('pornhub').syncWebCookie(); refreshPage(false); return 'toast://' + r.message; }),
        extra: { lineVisible: false }
      });
      d.push({
        title: '退出小程序会话',
        col_type: 'text_1',
        url: $('#noLoading#').lazyRule(function(){ $.require('pornhub').logoutLocal(); refreshPage(false); return 'toast://已退出小程序会话'; }),
        extra: { lineVisible: false }
      });
    } else {
      d.push({ title: '前往 X5 登录', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('pornhubLogin', {}), extra: { lineVisible: false } });
    }
    section(d, '常用入口');
    d.push({ title: '本地收藏库', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('pornhubLibrary', {}), extra: { lineVisible: false } });
    d.push({ title: '偏好与设置', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('pornhubSettings', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  function accountList(){
    var kind = clean(param('kind', 'favorites')), title = clean(param('pageTitle', '账号列表'));
    setPageTitle(title);
    var d = [], p = pageNo();
    var r = fetchAccountVideos(kind, p);
    if(!r.ok && p === 1){
      emptyBox(d, r.error || '无法读取账号内容', '', r.url || (base() + '/user/security'));
      d.push({ title: '前往账号设置', col_type: 'text_1', url: pageUrl('pornhubAccount', {}), extra: { lineVisible: false } });
      setResult(d);
      return;
    }
    if(kind === 'subscriptions'){
      for(var i = 0; i < r.items.length; i++) d.push(renderPersonCard(r.items[i]));
    } else {
      renderVideos(d, r.items);
    }
    if(!r.items.length && p === 1) emptyBox(d, '暂无内容', '以官方网页为准。', r.url);
    setResult(d);
  }

  function settings(){
    setPageTitle('设置与偏好');
    var d = [], curBase = base(), pq = prefQuality(), ly = coverLayout();
    section(d, '站点域名切换（当前：' + curBase.replace(/^https?:\/\//, '') + '）');
    for(var i = 0; i < BASE_PRESETS.length; i++){
      d.push(tab(BASE_PRESETS[i][0], curBase === BASE_PRESETS[i][1], $('#noLoading#').lazyRule(function(u){
        setItem('ph_base_v1', u);
        $.require('pornhub').clearMemCache();
        refreshPage(false);
        return 'toast://已切换站点：' + u;
      }, BASE_PRESETS[i][1]), 'text_1'));
    }
    d.push({
      title: '自定义域名',
      desc: curBase,
      col_type: 'text_1',
      url: $(curBase).input(function(){
        var v = String(input || '').trim().replace(/\/+$/, '');
        if(!/^https?:\/\//i.test(v)) return 'toast://请输入完整 https:// 地址';
        setItem('ph_base_v1', v);
        $.require('pornhub').clearMemCache();
        refreshPage(false);
        return 'toast://已更新站点：' + v;
      }),
      extra: { lineVisible: false }
    });

    section(d, '默认播放画质');
    var qs = [['自动最高', 'auto'], ['1080P', '1080'], ['720P', '720'], ['480P', '480'], ['240P', '240']];
    for(var qi = 0; qi < qs.length; qi++){
      d.push(tab(qs[qi][0], pq === qs[qi][1], $('#noLoading#').lazyRule(function(v){
        setItem('ph_pref_quality_v1', v); refreshPage(false); return 'toast://默认画质已保存';
      }, qs[qi][1]), 'flex_button'));
    }

    section(d, '视频封面布局');
    var ls = [['双列卡片', 'movie_2'], ['三列紧凑', 'movie_3'], ['左图列表', 'movie_1_left_pic']];
    for(var li = 0; li < ls.length; li++){
      d.push(tab(ls[li][0], ly === ls[li][1], $('#noLoading#').lazyRule(function(v){
        setItem('ph_cover_layout_v1', v); refreshPage(false); return 'toast://封面布局已切换';
      }, ls[li][1]), 'flex_button'));
    }

    section(d, '维护与数据');
    d.push({ title: '清理内存缓存', col_type: 'text_1', url: $('#noLoading#').lazyRule(function(){ $.require('pornhub').clearMemCache(); return 'toast://缓存已清理'; }), extra: { lineVisible: false } });
    d.push({ title: '清空搜索记录', desc: Store.searchHist().length + ' 条', col_type: 'text_1', url: $('#noLoading#').lazyRule(function(){ $.require('pornhub').clearSearch(); refreshPage(false); return 'toast://已清空搜索记录'; }), extra: { lineVisible: false } });
    d.push({ title: '本地程序安装 / 修复', desc: '版本 ' + VERSION + ' · Build ' + BUILD, col_type: 'text_1', url: pageUrl('ruleRepoUpdate', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    base: base,
    pageUrl: pageUrl,
    extractBracketArray: extractBracketArray,
    parseVideos: parseVideos,
    parseMediaDefinitions: parseMediaDefinitions,
    extractStreams: extractStreams,
    parseDetail: parseDetail,
    parseComments: parseComments,
    parseCategories: parseCategories,
    parseCreators: parseCreators,
    parseCreatorDetail: parseCreatorDetail,
    parseShorts: parseShorts,
    parseGifs: parseGifs,
    parsePlaylists: parsePlaylists,
    parsePlaylistContract: parsePlaylistContract,
    decodeHtml: decodeHtml,
    isSeoBoilerplate: isSeoBoilerplate,
    zhPersonType: zhPersonType,
    buildPlayModel: buildPlayModel,
    resolvePlay: resolvePlay,
    zhCategory: zhCategory,
    activeCookie: activeCookie,
    accountReady: accountReady,
    accountIdentityReady: accountIdentityReady,
    accountName: accountName,
    detectAccountName: detectAccountName,
    isLoggedInSecurityHtml: isLoggedInSecurityHtml,
    saveWebLogin: saveWebLogin,
    syncWebCookie: syncWebCookie,
    webViewLoginRule: webViewLoginRule,
    setAccountName: setAccountName,
    logoutLocal: logoutLocal,
    toggleOnlineFavorite: toggleOnlineFavorite,
    toggleOnlineSubscribe: toggleOnlineSubscribe,
    toggleLocal: toggleLocalFav,
    saveLocalFav: saveLocalFav,
    moveLocalFav: moveLocalFav,
    removeLocalFav: function(kind, url){ Store.remove(favKeyOf(kind), url); },
    getFavGroups: getFavGroups,
    addFavGroup: addFavGroup,
    renameFavGroup: renameFavGroup,
    deleteFavGroup: deleteFavGroup,
    clearFavGroupItems: function(k, grp){
      var list = Store.list(k).filter(function(it){ return (clean(it && it.group) || DEFAULT_GROUP) !== grp; });
      Store.putList(k, list, 120);
    },
    favGroupOf: favGroupOf,
    removeStoreItem: function(k, u){ Store.remove(k, u); },
    clearStoreList: function(k){ Store.putList(k, [], 120); },
    clearSearch: function(){ Store.clearSearch(); },
    clearMemCache: clearMemCache,
    home: home,
    detail: detail,
    comments: comments,
    categories: categories,
    category: category,
    creators: creators,
    creator: creator,
    shorts: shorts,
    playlists: playlists,
    playlist: playlist,
    gifs: gifs,
    searchHub: searchHub,
    search: search,
    library: library,
    login: login,
    account: account,
    accountList: accountList,
    settings: settings
  };
})();
return PH;

})()
