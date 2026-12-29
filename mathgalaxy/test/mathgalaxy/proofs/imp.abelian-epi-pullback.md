# 双积的核与满态射的消去
`imp.abelian-epi-pullback` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `prop.biproduct-is-product` 二元积与余积的等价性 + `def.fibered-product` 纤维积 / 纤维余积 + `def.kernel-cokernel` 核与余核 + `def.mono` 单态射与满态射 → `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出

设 $P=E\times_Y T$，投影记为 $p:P\to E$、$q:P\to T$。由双积的两组泛性质，$(p,q):P\to E\oplus T$ 是 $(e,-f):E\oplus T\to Y$ 的核：到双积的箭头被后者消去，恰好表示两条到 $Y$ 的复合相等。$(e,-f)$ 满，因为它与第一含入的复合就是满态射 $e$。

在阿贝尔范畴中满态射是自身核的余核，所以 $(e,-f)$ 是 $(p,q)$ 的余核。给定 $h:T\to W$ 满足 $hq=0$，态射 $(0,h):E\oplus T\to W$ 在上述核上为零，由余核泛性质唯一分解为 $c(e,-f)$。与第一含入复合得 $ce=0$；因 $e$ 满，$c=0$。故 $h=0$。把这一结论用于满足 $h_1q=h_2q$ 的两个态射之差，便知 $q$ 满。

> 续见 proofs/imp.abelian-epi-pullback.2.md
