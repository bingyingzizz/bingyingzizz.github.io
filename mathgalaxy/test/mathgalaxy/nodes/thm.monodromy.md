# 单值性定理　`thm.monodromy`
单值性定理：单连通区域内沿同伦路径的延拓结果相同
layer 47 · 定理 · 解析延拓与整函数 · 复变函数
[在星图里打开](../#n=thm.monodromy)　·　[节点索引](../index.md)

设 $\Omega$ 为单连通区域，$D\subseteq\Omega$ 为以 $a$ 为中心的开圆盘。若全纯函数 $f:D\to\mathbb C$ 的芽能沿 $\Omega$ 中每条从 $a$ 出发的路径解析延拓，则任意两条同终点的此类路径给出相同的终点芽。因此存在唯一的全纯函数 $F:\Omega\to\mathbb C$ 满足 $F|_D=f$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.monodromy.2.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§34.2；Ahlfors, Complex Analysis (3rd ed.), Ch. 8 §1.6 · The Monodromy Theorem

## 说明
沿所有路径可延拓是必要前提。例如在含原点的圆盘内，非零点附近的平方根芽无法延拓为整个圆盘上的全纯平方根。否则由 $g(z)^2=z$ 得 $g(0)=0$ 与 $2g(0)g^\prime(0)=1$，矛盾。

引用：`thm.monodromy`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
