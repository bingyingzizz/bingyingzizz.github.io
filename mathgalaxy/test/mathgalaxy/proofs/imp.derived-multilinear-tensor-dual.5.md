# 固定最后一个变元，逐次应用张量积的万有性质
`imp.derived-multilinear-tensor-dual` · 推出 · strong 边 · 根 `../`

`thm.tensor-universal-property` 张量积的万有性质 + `def.tensor-product-vs` 张量积（向量空间） + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `def.multilinear-form` 多重线性型 + `def.dual-space` 对偶空间 + `def.natural-transformation` 自然变换 → `prop.multilinear-tensor-dual` 多重线性型与张量幂的对偶

$$(\lambda\circ T^{\otimes n})(u_1\otimes\cdots\otimes u_n)=\lambda(Tu_1\otimes\cdots\otimes Tu_n).$$
因此先拉回再限制与先限制再逐个变元拉回相同，这就证明了自然性。

> 固定最后一个变元后，先把其余变元上的多重线性型延拓到前一阶张量幂。
