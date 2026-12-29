# 通过投射满射、推出和拉回分类扩张
`imp-link.dimshift-ext1` · 推出 · strong 边 · 根 `../`

`thm.mod-enough-projectives` 足够多投射对象 + `thm.ext-balanced` 扩展群的双边算法 + `def.split-exact` 分裂短正合列 + `def.projective-object` 投射 / 内射对象 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.ext1-extensions` 一阶扩展的分类

取投射模到 $M$ 的满射，记短正合列为 $0\to K\xrightarrow{d}P\xrightarrow{p}M\to0$。把 $K$ 的投射消解拼到 $P$ 前面，得到 $M$ 的消解。由 `thm.ext-balanced`，可向 $N$ 取 Hom 计算一阶 Ext。此时，一次余循环是从一次项到 $N$ 的模同态，且必须在二次项微分的像上为零。由消解正合，这个像恰是一次项到 $K$ 的满射的核，故一次余循环正是经 $K$ 分解的映射，一次边界正是从 $P$ 限制而来的映射。因此
$$\operatorname{Ext}^1_R(M,N)=\operatorname{coker}(\operatorname{Hom}(P,N)\to\operatorname{Hom}(K,N)).$$

> 续见 proofs/imp-link.dimshift-ext1.2.md
