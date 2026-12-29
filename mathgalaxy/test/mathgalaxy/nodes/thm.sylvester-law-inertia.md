# 惯性定理　`thm.sylvester-law-inertia`
Sylvester 惯性定理
layer 27 · 定理 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=thm.sylvester-law-inertia)　·　[节点索引](../index.md)

设 $A$ 为 $n$ 阶实对称矩阵，$Q(x)=x^{\mathsf T}Ax$ 的正、负惯性指数分别为 $p,q$。则 $A$ 合同于
$$\operatorname{diag}(I_p,-I_q,0_{n-p-q}).$$
同阶实对称矩阵合同当且仅当正、负惯性指数分别相等。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.hessian-coordinate-change`](../nodes/prop.hessian-coordinate-change.md) Hessian 的坐标变换

- …另有出边，续页见 [第 3 页](./thm.sylvester-law-inertia.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.sylvester-law-inertia.2.md)

refs: K. Conrad, Bilinear Forms, Theorem 6.19, Corollary 6.20 and §6 Exercise 10 (nondegenerate case)

## 说明
阶数不可省略。$[1]$ 与 $\operatorname{diag}(1,0)$ 的正、负惯性指数相同，零块维数不同。

引用：`thm.sylvester-law-inertia`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
