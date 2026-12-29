# 在单位元求值并用内射消解识别右导出函子
`imp.invariants-evaluation` · 推出 · strong 边 · 根 `../`

`def.invariant-functor` 不变量函子 + `prop.group-ring-action` 群模与群环模的对应 + `def.exact-functor` 正合函子 + `def.group-cohomology` 群上同调 + `def.ext` 扩展群 Ext + `def.resolution` 消解 + `thm.mod-enough-injectives` 足够多内射对象 + `def.adjoint` 伴随函子 → `prop.invariants-evaluation` 不变量函子的表示

对任意 $R$-模 $T$，若 $f:\mathrm{triv}(T)\to M$ 是 $R[G]$-模同态，则 $gf(t)=f(gt)=f(t)$ 对每个 $g,t$ 成立，故 $f$ 的像在 $M^G$ 内，唯一经其包含映射分解。反过来，每个 $R$-线性映射 $T\to M^G$ 与包含复合是 $R[G]$-线性的。两个构造互逆，对 $T,M$ 自然，故得到右伴随。
