# imp.fourier-multiplication-formula · implication · draft translation

$$\int f(x)\Bigl(\int g(y)e^{-2\pi ixy}dy\Bigr)dx=\int g(y)\Bigl(\int f(x)e^{-2\pi ixy}dx\Bigr)dy,$$
The left side is $\int f(x)\hat g(x)dx$ and the right $\int g(y)\hat f(y)dy$. Both outer integrals converge absolutely because $|\hat g|\le\|g\|_1$, $|\hat f|\le\|f\|_1$ (`prop.fourier-transform-well-defined`), and $f,g\in L^1$. Rename the variable on the right $\xi$ to obtain the assertion. There is no complex conjugation; the formula expresses symmetry of a bilinear pairing, not the Fourier transform of the product $fg$, and does not require Fourier inversion. ∎

[Chinese original](./imp.fourier-multiplication-formula.md)
