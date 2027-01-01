# 连通空间上对数分支的差　`prop.continuous-logarithms-differ`
连续复对数分支相差整数倍 2πi
layer 39 · 命题 · 复变函数基础 · 复变函数
[在星图里打开](../#n=prop.continuous-logarithms-differ)　·　[节点索引](../index.md)

设 $X$ 为非空连通拓扑空间，$h:X\to\mathbb C\setminus\{0\}$ 连续。若连续函数 $L_1,L_2:X\to\mathbb C$ 满足 $e^{L_1(x)}=e^{L_2(x)}=h(x)$（$x\in X$），则存在唯一整数 $k\in\mathbb Z$，使 $L_1-L_2=2\pi i k$ 在全 $X$ 上成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.continuous-logarithms-differ.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.continuous-logarithms-differ.3.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§15.3；Ahlfors, Complex Analysis (3rd ed.), Ch. 2 §§3.1, 3.4

## 说明
当 $X$ 不连通时，差在各连通分支上常值，且对应整数函数局部常值，不必在全空间恒定。空空间上任何整数均满足恒等式，故唯一性需要非空。全纯对数的定义见 `def.holomorphic-logarithm`。

引用：`prop.continuous-logarithms-differ`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
