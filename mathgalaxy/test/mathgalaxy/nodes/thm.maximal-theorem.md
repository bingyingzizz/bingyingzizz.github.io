# 极大定理　`thm.maximal-theorem`
极大定理（弱 (1,1) 不等式）
layer 36 · 定理 · 微分定理 · 实变函数+数学分析
[在星图里打开](../#n=thm.maximal-theorem)　·　[节点索引](../index.md)

存在常数 $C > 0$（只依赖维数 $n$），使对一切 $f \in L^1$ 与一切 $\alpha > 0$：

$$m(\{x : Hf(x) > \alpha\}) \le (C/\alpha)\cdot\int |f(x)| dx$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.maximal-theorem.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.maximal-theorem.4.md)

refs: G. B. Folland, Real Analysis, 2nd ed., Theorem 3.17, p. 96；Rudi Weikard, Real Analysis, MA 645/646 (2024), §6.1.2, p. 37 (maximal function of a measure)

## 说明
这是弱 $(1,1)$ 型估计，可取 $C=3^n$。它同时控制所有半径的平均值的上确界，因而可以控制上极限超过阈值的例外集。仅知道每一项的例外集测度趋于零还不足以推出几乎处处收敛。

引用：`thm.maximal-theorem`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
