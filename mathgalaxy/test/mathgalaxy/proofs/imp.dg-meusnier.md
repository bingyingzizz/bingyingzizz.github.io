# 法曲率的定义 $\implies$ Meusnier 定理
`imp.dg-meusnier` · 推出 · strong 边 · 根 `../`

`def.frenet-frame` 曲率与挠率 + `prop.unit-speed-parametrization` 单位速参数的存在与唯一性 + `def.normal-curvature` 法曲率 + `def.second-fundamental-form` 第二基本形式 → `thm.meusnier` Meusnier 定理

曲线 $\gamma$ 在参数零处速度为一，故附近速度非零。以该点为弧长原点，由 `prop.unit-speed-parametrization` 沿原方向作局部弧长重参数化；弧长对原参数在零处的导数为一，故此点切向量不变。单位切向量对弧长的导数不变，故曲率和主法向也不变。仍用原记号，此时曲线单位速，$\gamma(0) = p$，记 $V := \gamma'(0) \in T_{p}S$。以下均在参数零处取值。由 $\langle \gamma', n\rangle = 0$ 求导：

$$0 = \langle \gamma'', n\rangle+\langle \gamma', \mathrm{d}n(\gamma')\rangle \implies \langle \gamma'', n\rangle = -\langle V, \mathrm{d}n(V)\rangle = II(V,V).$$

> 续见 proofs/imp.dg-meusnier.2.md
