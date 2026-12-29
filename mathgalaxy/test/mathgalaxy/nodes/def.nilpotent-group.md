# 幂零群　`def.nilpotent-group`
幂零群：下中心列终止
layer 16 · 定义 · 代数结构 · 抽象代数
[在星图里打开](../#n=def.nilpotent-group)　·　[节点索引](../index.md)

相关性质与结果 · [上下中心列判据](./prop.central-series-test.md)

设 $G$ 是群。归纳定义**下中心列**
$\gamma_0 = G, \qquad \gamma_{i+1} = [G, \gamma_i] = \langle\, [g, x] : g \in G,\ x \in \gamma_i \,\rangle .$
若存在 $c \ge 0$ 使 $\gamma_c = \{e\}$，称 $G$ 是**幂零群**；最小的这样的 $c$ 叫 $G$ 的**幂零类**。

也定义**上中心列**。从 $Z_0=\{e\}$ 开始，令 $Z_{i+1}$ 为商群的中心 $Z(G/Z_i)$ 在商映射 $G\to G/Z_i$ 下的原像。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.nilpotent-group.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.nilpotent-group.4.md)

refs: J. S. Milne, Group Theory, v4.01, Nilpotent groups, pp. 93–94；Keith Conrad, Subgroup Series I, §4, pp. 11–12

## 说明
平凡群的幂零类为零，非平凡交换群的幂零类为一。这两列的关系见 `prop.central-series-test`。

引用：`def.nilpotent-group`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
