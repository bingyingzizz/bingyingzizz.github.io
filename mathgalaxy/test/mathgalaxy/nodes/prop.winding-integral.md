# 绕数的积分表示　`prop.winding-integral`
绕数是整数，等于连续辐角的总增量除以 $2\pi$
layer 38 · 命题 · 复变函数基础 · 复变函数
[在星图里打开](../#n=prop.winding-integral)　·　[节点索引](../index.md)

所属主题 · [绕数](./def.winding-number.md)

设 $\gamma:[0,1]\to\mathbb C$ 为分段 $C^1$ 闭曲线，$a$ 不在曲线上。存在连续实函数 $\theta$ 使 $\gamma(t)-a=|\gamma(t)-a|e^{i\theta(t)}$。对任意这样的 $\theta$，按积分定义的绕数满足
$$n(\gamma,a)=\frac{\theta(1)-\theta(0)}{2\pi}\in\mathbb Z.$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.cauchy-integral-formula`](../nodes/thm.cauchy-integral-formula.md) Cauchy 积分公式

- …另有出边，续页见 [第 5 页](./prop.winding-integral.5.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.winding-integral.2.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§18.1；Ahlfors, Complex Analysis (3rd ed.), Ch. 4 §2.1

> 说明见 `notes/prop.winding-integral.md`

引用：`prop.winding-integral`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
