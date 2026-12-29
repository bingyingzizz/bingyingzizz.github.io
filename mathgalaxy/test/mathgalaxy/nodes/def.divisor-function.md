# 除数函数 τ 与 σ　`def.divisor-function`
除数个数与除数之和
layer 17 · 定义 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=def.divisor-function)　·　[节点索引](../index.md)

相关性质与结果 · [τ 与 σ 的乘积公式](./thm.divisor-formula.md)

对 $n \ge 1$ 定义

$$\tau(n) := \#\{\, d \ge 1 : d \mid n \,\}, \qquad \sigma(n) := \sum_{d \mid n} d .$$

$\tau(n)$ 是 $n$ 的正因数个数，$\sigma(n)$ 是它们之和。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.divisor-function.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.divisor-function.3.md)

refs: 华罗庚《数论导引》第六章；T. M. Apostol, Introduction to Analytic Number Theory, Ch. 2；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Lecture 15, divisor functions, p. 82, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
积性与素因子公式见 `thm.divisor-formula`。$\sigma(n)=2n$ 的正整数称为完全数，等价地，所有小于自身的正因数之和等于自身，例如 $6=1+2+3$。

引用：`def.divisor-function`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
