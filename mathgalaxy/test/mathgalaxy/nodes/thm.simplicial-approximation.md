# 单纯逼近　`thm.simplicial-approximation`
有限源复形上的单纯逼近定理
layer 29 · 定理 · 同调群 · 拓扑学
[在星图里打开](../#n=thm.simplicial-approximation)　·　[节点索引](../index.md)

设 $K, L$ 是单纯复形，$K$ **有限**，$f : |K| \to |L|$ 连续。记 $K^{(m)}$ 为 $K$ 的 $m$ 次**重心重分**（$|K^{(m)}| = |K|$，沿重分同胚识别两个实现）。则存在 $m \ge 1$ 与**单纯映射**

$$g : K^{(m)} \longrightarrow L$$

使 $|g| \simeq f$（$|g|$ 与 $f$ 同伦）。还可要求每个顶点的开星在原映射下落在对应像顶点的开星内。满足此条件的 $g$ 叫 $f$ 的一个**单纯逼近**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.simplicial-approximation.2.md)

refs: Hatcher, Algebraic Topology, §2.C, Theorem 2C.1 and Lemma 2C.2, pp. 177–179.

## 说明
顶点的开星是该顶点重心坐标为正的点集。取开星条件能保证原映射和逼近映射逐点同处一个单形。单纯链与奇异链的比较见 `thm.simplicial-singular-comparison`。

引用：`thm.simplicial-approximation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
