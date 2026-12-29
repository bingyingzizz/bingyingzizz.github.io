# 沿直线用一元 Taylor 公式，结合对称矩阵的谱估计
`imp.second-derivative-test` · 推出 · strong 边 · 根 `../`

`thm.chain-rule-multi` 多元链式法则 + `thm.taylor` Taylor 公式 + `thm.mixed-partials` 混合偏导相等 + `thm.spectral-theorem` 谱定理（实对称） → `thm.second-derivative-test` 极值判别（Hessian 判据）

若半定且有核，在正交特征坐标中保留非零特征值给出的二次项，在零特征方向分别加上或减去坐标四次方之和。两者在该临界点的 Hessian 相同，半正定时前者有严格极小，后者不具有极小；半负定时取相反数使 Hessian 半正定即可。
