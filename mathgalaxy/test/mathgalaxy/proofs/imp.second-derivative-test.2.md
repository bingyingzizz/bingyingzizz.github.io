# 沿直线用一元 Taylor 公式，结合对称矩阵的谱估计
`imp.second-derivative-test` · 推出 · strong 边 · 根 `../`

`thm.chain-rule-multi` 多元链式法则 + `thm.taylor` Taylor 公式 + `thm.mixed-partials` 混合偏导相等 + `thm.spectral-theorem` 谱定理（实对称） → `thm.second-derivative-test` 极值判别（Hessian 判据）

由混合偏导相等，$H_f(a)$ 实对称。若它正定，谱定理给出正的最小特征值 $\lambda$，在标准正交特征基中逐项估计得到 $h^{\mathsf T}H_f(a)h\ge\lambda\|h\|^2$。取 $\varepsilon=\lambda/4$，函数增量至少为 $\lambda\|h\|^2/4>0$。负定时 $-H_f(a)$ 正定，对 $-f$ 用同一结论。

若有特征值 $\lambda_+>0>\lambda_-$，取对应单位特征向量 $v_\pm$。选 $\varepsilon=\min(\lambda_+,-\lambda_-)/4$，对充分小的非零 $t$，在 $h=tv_\pm$ 处余项绝对值至多为 $|\lambda_\pm|t^2/4$，故两方向的增量分别严格为正、负，即使另有零特征值也一样。

> 续见 proofs/imp.second-derivative-test.3.md
