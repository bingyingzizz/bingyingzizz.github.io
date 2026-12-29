# 通过投射满射、推出和拉回分类扩张
`imp-link.dimshift-ext1` · 推出 · strong 边 · 根 `../`

`thm.mod-enough-projectives` 足够多投射对象 + `thm.ext-balanced` 扩展群的双边算法 + `def.split-exact` 分裂短正合列 + `def.projective-object` 投射 / 内射对象 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.ext1-extensions` 一阶扩展的分类

Baer 和先取两扩张在 $M$ 上的纤维积，再沿 $N\oplus N\to N$ 的加法推出。成对的提升在这个纤维积中给出提升，限制到 $K$ 后得到 $(\theta_1,\theta_2)$，推出后变成 $\theta_1+\theta_2$，所以对应保持加法。零映射的商正是分裂列，而任意分裂列可选限制为零的提升。
自然性也可从余核描述看出。改变系数模时沿系数映射推出扩张，核上的映射随之作后合成。沿基模映射拉回扩张时，在选定的两个投射模满射之间选取覆盖基模映射的提升，并限制到各自的核，余核代表作预合成。两个提升的差经原核分解，所得差来自新投射模，故余核类不

> 续见 proofs/imp-link.dimshift-ext1.6.md
