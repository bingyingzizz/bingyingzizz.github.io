# L¹ 里的逼近　`thm.approximation-L1`
$L^{1}$ 中可用简单函数 / 连续函数逼近
layer 33 · 定理 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=thm.approximation-L1)　·　[节点索引](../index.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $f \in L^1(\mu)$。则对任意 $\varepsilon > 0$，存在简单函数 $\varphi = \sum_j a_j \chi_{E_j}$ 使

$$\int |f - \varphi| d\mu < \varepsilon$$

若 $\mu$ 是 $\mathbb R^n$ 上在紧集上有限的正 Borel 测度或其完备化，还能要求各 $E_j$ 是有限个有界开方盒的并（开方盒是 $n$ 个有界开区间的笛卡尔积，此时允许交叠），并且存在紧支撑连续函数 $g$ 使

$$\int |f - g| d\mu < \varepsilon$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.approximation-L1.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./thm.approximation-L1.6.md)

refs: Folland, Real Analysis, §§2.3, 7.2

> 说明见 `notes/thm.approximation-L1.md`

引用：`thm.approximation-L1`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
