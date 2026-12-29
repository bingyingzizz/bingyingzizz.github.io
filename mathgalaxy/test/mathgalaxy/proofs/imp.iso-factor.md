# 由复合可逆分解中间表示
`imp.iso-factor` · 推出 · strong 边 · 根 `../`

`def.representation-morphism` 表示同态 + `def.indecomposable-representation` 不可分解表示 → `lem.iso-factorization` 同构因子引理

令 $U=\operatorname{im}\beta$，$K=\ker\alpha$。对任意 $w\in W$，取 $v=(\alpha\beta)^{-1}\alpha(w)$，则 $w-\beta(v)\in K$。若 $\beta(v)\in K$，则 $\alpha\beta(v)=0$，由单射性 $v=0$。所以 $W=U\oplus K$。两项都是子表示。因 $V\ne0$ 且 $\alpha\beta$ 可逆，$U\ne0$，不可分解性迫使 $K=0$。故 $\alpha$ 单射且 $U=W$，即 $\beta$ 满射。又因复合可逆，$\alpha$ 满射且 $\beta$ 单射。两者的逆仍交织，故二者都是同构。

> 结论：$V\ne0$、$W$ 不可分解，且 $\alpha\beta$ 是 $V$ 的自同构时，$\alpha:W\to V$ 与 $\beta:V\to W$ 都是同构。
