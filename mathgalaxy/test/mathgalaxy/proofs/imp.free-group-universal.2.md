# 逐字母求值，再用延拓唯一性验证函子律
`imp.free-group-universal` · 推出 · strong 边 · 根 `../`

`prop.free-word-reduction` 自由群的约化正规形 + `def.group-hom` 群同态 + `def.functor` 函子 + `def.adjoint` 伴随函子 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `def.free-group-universal` 自由群的泛性质

**函子性与自然性。** $F(\operatorname{id}_S)$ 与恒等同态在生成元上一致。若 $a:S\to T$、$b:T\to R$，则 $F(b\circ a)$ 与 $F(b)\circ F(a)$ 都把 $s$ 对应的生成元送到 $b(a(s))$ 对应的生成元。由唯一性得两条函子公理。

对 $h:F(T)\to G$ 及 $k:G\to H$，由 $F(a)$ 的定义，
$$U(k\circ h\circ F(a))\circ\iota_S=U(k)\circ(U(h)\circ\iota_T)\circ a.$$
这说明限制双射同时与源端预合成和目标端后合成相容。按伴随的定义，$F\dashv U$。
