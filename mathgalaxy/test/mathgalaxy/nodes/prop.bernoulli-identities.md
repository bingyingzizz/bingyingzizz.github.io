# Bernoulli 数的生成函数与多项式恒等式　`prop.bernoulli-identities`
Bernoulli 数的生成函数与多项式恒等式
layer 15 · 命题 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=prop.bernoulli-identities)　·　[节点索引](../index.md)

所属主题 · [伯努利数](./def.bernoulli-number.md)

令 $E(t)=\sum_{k\ge0}t^k/k!$，在有理系数形式幂级数中有
$F(t)=\sum_{n\ge0}B_n\frac{t^n}{n!}=\frac{t}{E(t)-1}.$
这里商表示常数项为一的级数 $(E(t)-1)/t$ 的乘法逆元。$B_1=-1/2$，且 $B_{2k+1}=0$（$k\ge1$）。对 $n\ge1$ 有
$B_n'(x)=nB_{n-1}(x),\qquad B_n(x+1)-B_n(x)=nx^{n-1}.$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.euler-maclaurin`](../nodes/thm.euler-maclaurin.md) 欧拉–麦克劳林公式

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.bernoulli-identities.2.md)

refs: Graham–Knuth–Patashnik, Concrete Mathematics, Ch. 6

引用：`prop.bernoulli-identities`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
