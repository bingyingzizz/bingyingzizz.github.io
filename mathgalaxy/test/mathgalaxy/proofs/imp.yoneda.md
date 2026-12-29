# 由恒等态射的像构造互逆映射
`imp.yoneda` · 推出 · strong 边 · 根 `../`

`def.functor` 函子 + `def.natural-transformation` 自然变换 + `def.hom-functor` Hom 函子 → `lem.yoneda` 米田引理

由 `def.hom-functor` 取 $h^X(Y)=\operatorname{Hom}(X,Y)$，在态射上作用为后复合。令 $\Phi_{X,F}(\alpha)=\alpha_X(1_X)$。给定 $s\in F(X)$，令 $\Psi_{X,F}(s)_Y(f)=F(f)(s)$，其中 $f:X\to Y$。对 $g:Y\to Z$，有
$$F(g)\Psi_{X,F}(s)_Y(f)=F(gf)(s)=\Psi_{X,F}(s)_Z(gf),$$
由 `def.functor` 的复合律得到的这个等式正是 `def.natural-transformation` 的交换条件，所以 $\Psi_{X,F}(s)$ 是自然变换。由 $F(1_X)=1_{F(X)}$ 得 $\Phi\Psi(s)=s$。反之，将 $\alpha:h^X\implies F$ 关于 $f:X\to Y$ 的自然性作用于 $1_X$，得到
$$\alpha_Y(f)=F(f)(\alpha_X(1_X))=\Psi\Phi(\alpha)_Y(f).$$
这证明两映射互逆。

> 续见 proofs/imp.yoneda.2.md
