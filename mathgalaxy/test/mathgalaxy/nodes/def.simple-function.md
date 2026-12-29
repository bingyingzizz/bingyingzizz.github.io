# 简单函数　`def.simple-function`
简单函数
layer 20 · 定义 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=def.simple-function)　·　[节点索引](../index.md)

可测函数 $\varphi : X \to \mathbb{C}$ 是**简单函数**，当且仅当它只取**有限多个值**。等价地，它可以写成

$$\varphi = \sum_{j=1}^{n} a_j \chi_{E_j}$$

其中 $a_j \in \mathbb{C}$，$E_j = \varphi^{-1}(\{a_j\}) \in \mathcal{M}$ 两两不交并覆盖 $X$。这里 $\chi_E$ 是集合 $E$ 的示性函数，在 $E$ 上取一，在补集上取零。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.simple-function.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.simple-function.3.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §1.1.5, p. 2（非负情形）；Folland, Real Analysis, §2.2

## 说明
用原像将定义域按函数的不同取值分块。简单函数的积分见 `def.integral-simple`，逐点逼近见 `thm.simple-approximation`。

引用：`def.simple-function`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
