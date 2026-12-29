# 张量积的函子性质　`prop.tensor-functor-properties`　·　说明
根 `../`

固定左模 $N$ 时，右伴随将阿贝尔群 $A$ 送到右模 $\operatorname{Hom}_{\mathbb Z}(N,A)$，作用由 $(hr)(n)=h(rn)$ 给出，见 `thm.balanced-hom-tensor-adjunction`。交换环上的结合律允许省略多重张量积的括号。

张量积一般不保核。例如 $\mathbb Z$ 上乘 $2$ 是单射，与 $\mathbb Z/2\mathbb Z$ 取张量积后，由单位同构得到的映射为零。它也未必保无限积。例如 $(\prod_{n\ge1}\mathbb Z)\otimes_{\mathbb Z}\mathbb Q\to\prod_{n\ge1}\mathbb Q$ 的像中，每个序列都有公共分母，因为每个张量是有限个纯张量之和。序列 $(1/n)_{n\ge1}$ 不满足此条件。
