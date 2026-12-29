# 余像　`def.coimage`
范畴中的余像
layer 7 · 定义 · 单满、子对象与像 · 范畴论
[在星图里打开](../#n=def.coimage)　·　[节点索引](../index.md)

设 $f:X\to Y$ 是范畴中的态射。**余像**是分解 $f=bq$，其中 $q:X\to Q$ 为满态射，且对任一分解 $f=b'q'$（$q':X\to Q'$ 为满态射），存在唯一 $v:Q'\to Q$ 满足 $vq'=q$、$bv=b'$。

余像不一定存在。记其余像对象为 $\operatorname{coim} f=Q$。

## 为什么成立（入边，证明在 proofs/）
- [`def.mono`](../nodes/def.mono.md) 单态射与满态射：用到了定义 单态射与满态射　[proofs/dep.mono-coimage.md](../proofs/dep.mono-coimage.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Definition 1.3.11, Exercise 1.33, p. 24, Exercise 5.9, p. 103

> 说明见 `notes/def.coimage.md`

引用：`def.coimage`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
