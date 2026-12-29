# 从自由作用和函数集得到两个伴随
`imp.forgetful-exactness-adjunction` · 推出 · strong 边 · 根 `../`

`thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `def.adjoint` 伴随函子 + `prop.limit-construction` 极限的构造 + `def.category-of-g-sets` G-集范畴 → `prop.forgetful-exactness` 遗忘函子的正合性

记作用的遗忘函子为 $U$。对集合 $S$，给 $G\times S$ 配以第一因子上的左乘作用。映射 $f:S\to U(X)$ 唯一延拓为 $(g,s)\mapsto g\cdot f(s)$，故 $G\times(-)\dashv U$。

再给函数集 $S^G$ 配以作用 $(g\cdot u)(h)=u(hg)$，结合律和单位律直接给出左作用。映射 $f:U(X)\to S$ 对应于等变映射 $x\mapsto(h\mapsto f(h\cdot x))$，逆对应在单位元处求值。两组对应都与前后合成交换。因此 $U$ 又是左伴随。

> 续见 proofs/imp.forgetful-exactness-adjunction.2.md
