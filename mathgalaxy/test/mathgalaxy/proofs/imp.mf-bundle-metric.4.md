# 用光滑单位分解加权局部内积
`imp.mf-bundle-metric` · 推出 · strong 边 · 根 `../`

`def.vector-bundle` 向量丛 + `def.bundle-section` 丛的截面 + `def.inner-product` 内积 + `thm.smooth-partition-unity` 光滑单位分解 + `def.riemannian-metric` Riemann 度量 + `def.fiber-metric` 纤维度量 → `prop.bundle-metric` 纤维度量的存在性

取从属于此开覆盖的光滑单位分解 $(\rho_\alpha)$。将 $\rho_\alpha g_\alpha$ 在 $U_\alpha$ 外延拓为零。由于 $\operatorname{supp}\rho_\alpha\subseteq U_\alpha$，每个外部点都有一个邻域使延拓项恒为零，所以延拓光滑。由支集族局部有限，
$$g=\sum_\alpha \rho_\alpha g_\alpha$$
在每点附近是有限和，故给出光滑的对称双线性配对。若 $0\ne u\in E_p$，每项在 $(u,u)$ 上都非负，而 

> 续见 proofs/imp.mf-bundle-metric.5.md
