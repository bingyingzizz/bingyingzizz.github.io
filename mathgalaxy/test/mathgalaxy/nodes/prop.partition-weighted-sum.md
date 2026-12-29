# 单位分解的加权和　`prop.partition-weighted-sum`
用单位分解拼合局部连续函数
layer 21 · 命题 · 仿紧与单位分解 · 拓扑学
[在星图里打开](../#n=prop.partition-weighted-sum)　·　[节点索引](../index.md)

所属主题 · [单位分解](./def.partition-of-unity.md)

设 $(\rho_i)$ 是从属于开覆盖 $(U_i)$ 的单位分解，$f_i:U_i\to\mathbb R$ 连续。将 $\rho_i f_i$ 在 $U_i$ 外补零得到 $g_i$。则 $g=\sum_i g_i$ 连续。若各 $f_i$ 在交集上一致，则 $g|_{U_i}=f_i$。

## 为什么成立（入边，证明在 proofs/）
- [`def.partition-of-unity`](../nodes/def.partition-of-unity.md) 单位分解 + [`def.continuous-map`](../nodes/def.continuous-map.md) 连续映射 + [`def.locally-finite-family`](../nodes/def.locally-finite-family.md) 局部有限族：在支撑外补零并在邻域内作有限和　[proofs/imp.partition-weighted-sum.md](../proofs/imp.partition-weighted-sum.md)

- …另有入边，续页见 [第 2 页](./prop.partition-weighted-sum.2.md)

refs: Munkres, Topology (2nd ed.), §41（单位分解，结论由定义推出）

引用：`prop.partition-weighted-sum`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
