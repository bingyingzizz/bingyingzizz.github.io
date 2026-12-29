# imp.L1-signed · implication · draft translation

**(b)** For indicator functions, the change of measure in integration is precisely (a), and it extends by linearity to integrable simple functions. For general $f\in L^1(\mu)$, the simple function approximation theorem gives simple functions $s_n$ converging pointwise to $f$ with $|s_n|\le |f|$. Hence $s_ng\to fg$ and $|s_ng|\le|f|$ almost everywhere. Apply dominated convergence on the right. On the left, use `def.integral-signed-measure` to handle the Jordan components of the real and imaginary parts separately. Each positive measure is bounded above by $\mu$, since the absolute value of each component on any measurable set is at most the total variation of that set; intersect with the positive and negative Hahn sets to obtain the 

> continued in proofs/imp.L1-signed.en.5.md
