# 一致凸　`def.uniformly-convex`
一致凸空间
layer 23 · 定义 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=def.uniformly-convex)　·　[节点索引](../index.md)

相关性质与结果 · [一致凸蕴含严格凸](./prop.uniformly-strict-convex.md)

称赋范空间 $(X, \|\cdot\|)$ **一致凸**（uniformly convex），若对每个 $\varepsilon \in (0, 2]$ 存在 $\delta > 0$，使得

$\|x\| = \|y\| = 1,\quad \|x - y\| \ge \varepsilon \implies \left\|\frac{x + y}{2}\right\| \le 1 - \delta .$

即「单位球面上相距不近的两点，中点严格深入球内，且深入量只依赖距离」。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.uniformly-convex.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.uniformly-convex.3.md)

refs: H. Brezis, Functional Analysis, Sobolev Spaces and Partial Differential Equations, §3.7, pp. 76–77（原书用闭单位球，这里用单位球面）

> 说明见 `notes/def.uniformly-convex.md`

引用：`def.uniformly-convex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
