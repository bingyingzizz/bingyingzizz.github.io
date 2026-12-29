# imp.rhom-chaus-banach-zero · implication · draft translation

**Convergent series.** Suppose $f\in K^{p}$ and $df=0$. Then $2f-[2]^{*}f=d(h^{*}f)$, that is,
$$f=\tfrac12[2]^{*}f+d\bigl(\tfrac12h^{*}f\bigr).$$
Since $[2]^{*}f$ is again a cocycle, iterating $m$ times gives
$$f=\frac{1}{2^{m}}[2^{m}]^{*}f+d\Bigl(\sum_{k=1}^{m}\frac{1}{2^{k}}h^{*}[2^{k-1}]^{*}f\Bigr).$$
Since $\|[2^{m}]^{*}f\|\le\|f\|$, $h^{*}$ is bounded, and $K^{p-1}$ is complete, the series converges and the first term tends to $0$. Since $d$ is continuous, letting $m\to\infty$ gives
$$f=d\Bigl(\sum_{k=1}^{\infty}\frac{1}{2^{k}}h^{*}[2^{k-1}]^{*}f\Bigr).$$
When $p=0$, $h^{*}f=0$, so the same formula gives $f=0$. $\blacksquare$

> continued in proofs/imp.rhom-chaus-banach-zero.en.5.md
