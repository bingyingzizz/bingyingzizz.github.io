# 用光滑单位分解加权局部内积
`imp.mf-bundle-metric` · 推出 · strong 边 · 根 `../`

`def.vector-bundle` 向量丛 + `def.bundle-section` 丛的截面 + `def.inner-product` 内积 + `thm.smooth-partition-unity` 光滑单位分解 + `def.riemannian-metric` Riemann 度量 + `def.fiber-metric` 纤维度量 → `prop.bundle-metric` 纤维度量的存在性

**构造。** 取向量丛的局部平凡化覆盖 $(U_\alpha,\Phi_\alpha)$。记 $L_{\alpha,p}:E_p\to\mathbb R^k$ 为平凡化在纤维上给出的线性同构。对 $u,v\in E_p$，令
$$g_{\alpha,p}(u,v)=\langle L_{\alpha,p}u,L_{\alpha,p}v\rangle_{\mathbb R^k}.$$
由线性和单射性，这是实内积。光滑局部截面在平凡化下有光滑的坐标函数，故两个截面的配对是光滑函数。

> 续见 proofs/imp.mf-bundle-metric.4.md
