# Урысон 引理　`lem.urysohn`
Урысон 引理
layer 8 · 引理 · 分离公理 · 拓扑学
[在星图里打开](../#n=lem.urysohn)　·　[节点索引](../index.md)

设 $X$ 是 $T_1$ 空间。则 $X$ **正规** $\iff$ 对任意两个不交闭集 $A, B \subseteq X$，存在连续函数

$$f : X \longrightarrow [0, 1], \qquad f|_{A} \equiv 0, \qquad f|_{B} \equiv 1.$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.chaus-reflective`](../nodes/prop.chaus-reflective.md) 紧 Hausdorff 空间的反射

- …另有出边，续页见 [第 4 页](./lem.urysohn.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.urysohn.2.md)

refs: Munkres, Topology (2nd ed.), §33, Theorem 33.1（只支持由正规性构造函数，反向由图内自证）

## 说明
把两个不交闭集送到 $0,1$，便能用实值函数分离它们。反向只从函数得到不交开邻域，单点闭由 $T_1$ 假设保证。两点集取平凡拓扑时，每对不交闭集至少一方为空，常值函数就够用，但该空间不满足 $T_1$。

引用：`lem.urysohn`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
