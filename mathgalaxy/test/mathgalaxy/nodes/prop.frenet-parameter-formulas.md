# 任意参数下的曲率与挠率　`prop.frenet-parameter-formulas`
正则参数下的曲率、挠率公式与换参不变性
layer 33 · 命题 · 活动标架与结构方程 · 微分几何
[在星图里打开](../#n=prop.frenet-parameter-formulas)　·　[节点索引](../index.md)

所属主题 · [曲率与挠率](./def.frenet-frame.md)

设 $\gamma:I\to\mathbb R^3$ 是 $C^2$ 正则曲线，点号表示对参数 $t$ 求导。则
$$\kappa=\frac{\lVert\dot\gamma\times\ddot\gamma\rVert}{\lVert\dot\gamma\rVert^3}.$$
若 $\gamma\in C^3$，则在 $\kappa>0$ 处还有
$$\tau=\frac{\langle\dot\gamma\times\ddot\gamma,\gamma^{(3)}\rangle}{\lVert\dot\gamma\times\ddot\gamma\rVert^2}.$$
曲率在 $C^2$ 微分同胚换参下、挠率在 $C^3$ 微分同胚换参下，在对应参数值处保持不变，包括反向换参。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.frenet-parameter-formulas.2.md)

refs: M. P. do Carmo, Differential Geometry of Curves and Surfaces (1976), §1-5, Exercise 12(b)–(c), p. 25（挠率符号相反）

引用：`prop.frenet-parameter-formulas`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
