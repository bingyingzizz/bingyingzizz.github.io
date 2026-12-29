# 用移位锥构造公共细化，再用锥的锥验证消去条件
`def-dep.kfrac-fractions` · 推出 · strong 边 · 根 `../`

`def.right-calculus-of-fractions` 右分式演算 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `thm.long-exact` 长正合列 + `cor.cohomology-cohomological-functor` 导出三角的上同调长列 → `prop.k-calculus-fractions` K(A) 允许分式演算

若 $a,b:Y\to Z$ 在预合成拟同构 $s:X\to Y$ 后相等，取同伦 $(a-b)s=dh+hd$。映射 $u:M(s)\to Z$ 定义为 $u(x,y)=h(x)+(a-b)y$，代入锥微分可知它是链映射。含入 $v:Z\to M(u)$ 的商为无环复形 $M(s)[1]$，故由短正合列的长正合列 `thm.long-exact` 知 $v$ 为拟同构。从 $M(s)$ 到 $M(u)$ 的负一次映射 $z\mapsto (z,0)$ 与微分的反交换子为 $vu$，故它零伦。限制到第二个直和项，得$va=vb$。这验证了消去条件。在对偶阿贝尔范畴中反转复形次数，得到另侧的构造。故满足分式演算

> 续见 proofs/def-dep.kfrac-fractions.4.md
