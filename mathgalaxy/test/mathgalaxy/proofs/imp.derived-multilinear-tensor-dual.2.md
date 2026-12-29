# 固定最后一个变元，逐次应用张量积的万有性质
`imp.derived-multilinear-tensor-dual` · 推出 · strong 边 · 根 `../`

`thm.tensor-universal-property` 张量积的万有性质 + `def.tensor-product-vs` 张量积（向量空间） + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `def.multilinear-form` 多重线性型 + `def.dual-space` 对偶空间 + `def.natural-transformation` 自然变换 → `prop.multilinear-tensor-dual` 多重线性型与张量幂的对偶

**归纳构造。** $n=1$ 时，这正是对偶空间的定义。设 $n\ge2$，记 $W=V^{\otimes(n-1)}$，于是 $V^{\otimes n}=W\otimes_K V$。给定 $n$ 重线性型 $f$，固定最后一个变元 $v$，令
$$f_v(v_1,\ldots,v_{n-1})=f(v_1,\ldots,v_{n-1},v).$$
由归纳假设，$f_v$ 唯一延拓为 $W$ 上的线性泛函 $\lambda_v$。因为 $f_{av+bv'}=af_v+bf_{v'}$，由唯一性可知 $\lambda_{av+bv'}=a\lambda_v+b\lambda_{v'}$。因此


> 续见 proofs/imp.derived-multilinear-tensor-dual.3.md
