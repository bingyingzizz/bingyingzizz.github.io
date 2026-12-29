# imp.mg4h1-product-log · implication · reviewed translation

prop.log-properties + prop.exp-real-range + def.log-function + prop.limit-arithmetic ⇒ thm.product-log

The logarithmic test for infinite products of positive factors

Since $u_n>0$, the partial products satisfy $P_n>0$ and $\log P_n=\sum_{j=1}^n\log u_j$. By `prop.log-properties` and `prop.exp-real-range`, the real logarithm and real exponential are continuous, and the real exponential is always positive. If $P_n\to L\ne0$, order preservation of `prop.limit-arithmetic` gives $L>0$ and hence $\log P_n\to\log L$. Conversely, if logarithmic partial sums tend to $s\in\mathbb R$, the inverse-function relation in `def.log-function` gives $P_n=\exp(\log P_n)\to\exp s>0$.

[Chinese original](./imp.mg4h1-product-log.md)
