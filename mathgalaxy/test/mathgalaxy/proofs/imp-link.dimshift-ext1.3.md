# 通过投射满射、推出和拉回分类扩张
`imp-link.dimshift-ext1` · 推出 · strong 边 · 根 `../`

`thm.mod-enough-projectives` 足够多投射对象 + `thm.ext-balanced` 扩展群的双边算法 + `def.split-exact` 分裂短正合列 + `def.projective-object` 投射 / 内射对象 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.ext1-extensions` 一阶扩展的分类

反向给 $\theta$，令
$$E_\theta=(N\oplus P)/\{(\theta(k),-d(k)):k\in K\}.$$
第一分量含入单，因为 $d$ 单；到 $M$ 的映射由 $p$ 给出且满，其核中任意代表的第二分量等于 $d(k)$，故用关系把它写到第一分量，验证正合。提升 $P\to E_\theta$ 由第二分量给出，限制到 $K$ 恰恢复 $\theta$。若 $\theta'=\theta+ud$，则 $(n,v)\mapsto(n-u(v),v)$ 下降为等价扩张，因为它将旧关系送到新关系，逆映射用 $+u$。对原扩张，$(n,v)\mapsto j(n)+h(v)$ 消去关系，诱导与两端恒等的同构：对 $e\in E$ 取 $p(v)=\pi(e)$，则 $e-h(v)\in\operatorname{im}j$，故该映射满。若 $j(n)+h(v)=0$，则 $p(v)=0$，写 

> 续见 proofs/imp-link.dimshift-ext1.4.md
