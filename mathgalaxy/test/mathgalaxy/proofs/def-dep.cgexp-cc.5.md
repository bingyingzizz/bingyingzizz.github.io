# 用紧生成化的伴随关系转置连续映射
`def-dep.cgexp-cc` · 等价 · strong 边 · 根 `../`

`prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的 → `cor.cg-exponential-adjoint` 紧生成空间的指数伴随

设 $k(-\times Y) \dashv kC(kY,-)$，即对紧生成的 $X, Y, Z$ 有对 $X, Z$ 自然的双射 $\operatorname{Hom}_{k\mathbf{Top}}(k(X\times Y), Z) \cong \operatorname{Hom}_{k\mathbf{Top}}(X, kC(kY,Z))$，它把 $f$ 送到 $\widehat{f}(x)(y) = f(x,y)$。左边就是 $C(k(X\times Y), Z)$。右边：$k$ 是含入的右伴随，对紧生成的 $X$ 有 $\operatorname{Hom}_{k\mathbf{Top}}(X, kC(Y,Z)) = C(X, C(Y,Z))$（$kY = Y$）。拼起来即得柯里化的自然双射 $C(k(X\times Y), Z) \cong C(X, C(Y,Z))$，得到集合层面的结论。要验证同胚，记 $[A,B]=kC(A,B)$，$A\boxtimes B=k(A\times B)$。对任意紧生成的 $W$，从 $W$ 到 $[X\boxtimes Y,Z]$ 的映射转置为 $W\boxtimes(X\boxtimes Y)\to Z$。由积的泛性质重排括号，再用两次伴随，得到 

> 续见 proofs/def-dep.cgexp-cc.6.md
