# 固定最后一个变元，逐次应用张量积的万有性质
`imp.derived-multilinear-tensor-dual` · 推出 · strong 边 · 根 `../`

`thm.tensor-universal-property` 张量积的万有性质 + `def.tensor-product-vs` 张量积（向量空间） + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `def.multilinear-form` 多重线性型 + `def.dual-space` 对偶空间 + `def.natural-transformation` 自然变换 → `prop.multilinear-tensor-dual` 多重线性型与张量幂的对偶

**自然性。** 给定线性映射 $T:U\to V$，从 $T$ 开始递归地把 $(w,u)$ 送到 $T^{\otimes(n-1)}(w)\otimes T(u)$。这是双线性映射，故诱导线性映射 $T^{\otimes n}$。它将每个纯张量的各个因子分别送入 $T$。纯张量张成张量幂（逐次展开为基张量的线性组合即可），故这一构造保持恒等与复合。对任一线性泛函 $\lambda$，


> 续见 proofs/imp.derived-multilinear-tensor-dual.5.md
