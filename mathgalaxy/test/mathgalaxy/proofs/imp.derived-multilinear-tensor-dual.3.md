# 固定最后一个变元，逐次应用张量积的万有性质
`imp.derived-multilinear-tensor-dual` · 推出 · strong 边 · 根 `../`

`thm.tensor-universal-property` 张量积的万有性质 + `def.tensor-product-vs` 张量积（向量空间） + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `def.multilinear-form` 多重线性型 + `def.dual-space` 对偶空间 + `def.natural-transformation` 自然变换 → `prop.multilinear-tensor-dual` 多重线性型与张量幂的对偶

$$B:W\times V\longrightarrow K,\qquad B(w,v)=\lambda_v(w)$$
是双线性映射。由张量积的万有性质，它唯一确定 $W\otimes_K V$ 上的线性泛函，且该泛函在纯张量上恰取 $f$ 的值。反过来，任何延拓在固定 $v$ 后都必须把 $w\otimes v$ 送到 $\lambda_v(w)$，故延拓唯一。

> 续见 proofs/imp.derived-multilinear-tensor-dual.4.md
