# 逐次对闭链短正合列作张量
`imp.flat-tensor-acyclic` · 推出 · strong 边 · 根 `../`

`def.flat-abelian-sheaf` 平坦阿贝尔层 + `def.acyclic-complex` 零调复形 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 → `prop.flat-tensor-acyclic` 平坦张量保持零调

记 $Z^n=\ker d^n$。零调给出短正合列 $0\to Z^n\to M^n\to Z^{n+1}\to0$。由`def.flat-abelian-sheaf`，施以 $P\otimes_{\mathbb Z}-$ 后各列仍正合。张量后的微分仍分解为相应的满态射再接单态射，故每一项处的核与前一微分的像都是 $P\otimes_{\mathbb Z} Z^n$ 对应的子对象。
