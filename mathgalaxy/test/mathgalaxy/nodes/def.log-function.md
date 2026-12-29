# 对数函数与 e　`def.log-function`
对数函数 $\log$ 与常数 $e$
layer 24 · 定义 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=def.log-function)　·　[节点索引](../index.md)

对每个 $x>0$，定义 $\log x$ 为满足 $\exp t=x$ 的唯一实数 $t$。这样得到的函数 $\log:(0,+\infty)\to\mathbb R$ 称为自然对数。记 $e=\exp 1=\sum_{n=0}^{\infty}1/n!$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.log-function.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.log-function.3.md)

refs: J. Feldman, A. Rechnitzer and E. Yeager, CLP-1 Differential Calculus (2024), §2.10, pp. 167–168（自然对数的反函数定义）；Rudin, Principles of Mathematical Analysis, Ch. 8

## 说明
解的存在性与唯一性见 `prop.exp-real-range`。由此有 $\exp(\log x)=x$（$x>0$）和 $\log(\exp t)=t$（$t\in\mathbb R$）。连续性、乘积公式和导数见 `prop.log-properties`。

引用：`def.log-function`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
