# 弱星收敛的判据　`prop.weak-star-net`
弱星邻域与网的逐点收敛
layer 26 · 命题 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=prop.weak-star-net)　·　[节点索引](../index.md)

所属主题 · [弱*拓扑](./def.weak-star-topology.md)

设 $E$ 为赋范空间，$f\in E^*$。在弱星拓扑下，以下集合构成 $f$ 的邻域基，其中 $m\ge1$，$x_1,\ldots,x_m\in E$，$\varepsilon>0$：
$$U(f;x_1,\ldots,x_m;\varepsilon)=\{g\in E^*: |(g-f)(x_j)|<\varepsilon,\ 1\le j\le m\}.$$
网 $(f_\alpha)$ 弱星收敛到 $f$，当且仅当每个 $x\in E$ 都满足 $f_\alpha(x)\to f(x)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.weak-star-net.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.weak-star-net.5.md)

refs: R. K. Srivastava, MA543: Functional Analysis, IIT Guwahati (2026-07-07), Definitions 5.9–5.10 (PDF p. 92)（逐点收敛，有限坐标邻域及双向证明由定义导出）, https://www.iitg.ac.in/rksri/MA543%20Functinal%20Analysis%20lecture%20notes%202020.pdf

引用：`prop.weak-star-net`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
