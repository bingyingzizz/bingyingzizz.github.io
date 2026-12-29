# imp.ell2-hilbert · implication · draft translation

If $x\in\ell^2(I)$, then the number of indices satisfying $|x_i|\ge1/n$ is at most $n^2\|x\|_2^2$; otherwise selecting more such coordinates violates the norm bound. Every nonzero coordinate has modulus at least some $1/n$, so the union of these finite sets is the support. By `prop.countable-union`, it is at most countable. By $|x_i+y_i|^2\le2(|x_i|^2+|y_i|^2)$, the space is closed under addition, and closure under scalar multiplication is immediate.
Sum over the union of the two supports. By $2|x_i\overline{y_i}|\le|x_i|^2+|y_i|^2$, the partial sums of absolute values are nondecreasing and bounded. By the monotone convergence theorem and the absolute convergence criterion, the inner product series converges. By invariance

> continued in proofs/imp.ell2-hilbert.en.3.md
