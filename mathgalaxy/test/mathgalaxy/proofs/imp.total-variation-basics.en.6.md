# imp.total-variation-basics · implication · draft translation

For a complex-valued integrable density, first use `prop.integral-abs-ineq` on each piece. By `prop.integral-gives-ac` integrating the modulus of the density gives a positive measure, so any partition satisfies
$$\sum_j|\nu(E_j)|\le\sum_j\int_{E_j}|f|\,d\mu=\int_E|f|\,d\mu.$$
For the lower bound make the directions of function values on each piece as close as possible. Take an integer $m\ge3$ and divide the nonzero complex plane into $m$ half-open sectors of equal angle. Partition $E$ into $F_k$ by which sector contains the function value, with zero values as a separate piece. The sectors are Borel sets, so each piece is measurable. If $\theta_k$ is the argument of the bisecting ray of the $k$-th se

> continued in proofs/imp.total-variation-basics.en.7.md
