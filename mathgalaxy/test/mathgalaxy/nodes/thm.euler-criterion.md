# Euler 判别法　`thm.euler-criterion`
$\left(\frac{a}{p}\right) \equiv a^{(p-1)/2}$
layer 22 · 定理 · 二次剩余与原根 · 数论
[在星图里打开](../#n=thm.euler-criterion)　·　[节点索引](../index.md)

设 $p$ 是奇素数，$a$ 为整数且 $p \nmid a$。则

$$\left(\frac{a}{p}\right) \equiv a^{\frac{p-1}{2}} \pmod p .$$
左端的 $\left(\frac{a}{p}\right)$ 是 Legendre 符号。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.euler-criterion.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.euler-criterion.4.md)

refs: 华罗庚《数论导引》第三章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Theorem 20.3, p. 109（Euler 判据）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
在奇素数模下，$1$ 与 $-1$ 属于不同的类；因此两个取值于 $\{1,-1\}$ 的整数若模 $p$ 同余，就相等。由本判别法可推出 `prop.legendre-multiplicativity`。

引用：`thm.euler-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
