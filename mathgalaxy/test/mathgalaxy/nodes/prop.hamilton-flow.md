# Hamilton 方程与 Liouville 定理　`prop.hamilton-flow`
Hamilton 流保持辛形式与体积形式
layer 44 · 命题 · 辛流形与 Hamilton 力学 · 微分几何
[在星图里打开](../#n=prop.hamilton-flow)　·　[节点索引](../index.md)

设 $H$ 是 $2n$ 维辛流形上的光滑函数。其 Hamilton 向量场存在且唯一，在 Darboux 坐标中积分曲线满足

$$\dot{q}_{i} = \frac{\partial H}{\partial p_{i}}, \qquad \dot{p}_{i} = -\frac{\partial H}{\partial q_{i}} .$$

该向量场的局部流保持辛形式 $\omega$，也保持体积形式 $\omega^n/n!$。反过来，保持辛形式的流的生成场局部是 Hamilton 向量场，全局存在 Hamilton 函数当且仅当内乘所得的一形式恰当。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.hamilton-flow.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 7 页](./prop.hamilton-flow.7.md)

refs: McDuff–Salamon, Introduction to Symplectic Topology, 3rd ed., §3.1, pp. 97–100；Ana Cannas da Silva, Lectures on Symplectic Geometry, §§18.1–18.3

> 说明见 `notes/prop.hamilton-flow.md`

引用：`prop.hamilton-flow`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
