# imp.total-variation-basics · implication · draft translation

ctor, then the angle between function values and the center direction on that piece is at most $\pi/m$. By the definition of complex integration and linearity of real integrals, taking the real part after rotation equals integrating the real part of the rotated function, giving
$$|\nu(F_k)|\ge\operatorname{Re}(e^{-i\theta_k}\nu(F_k))=\int_{F_k}\operatorname{Re}(e^{-i\theta_k}f)\,d\mu\ge\cos(\pi/m)\int_{F_k}|f|\,d\mu.$$
After summing, the left side is at most the total variation. Let $m\to\infty$; cosine tends to one, giving the desired lower bound. The computation uses only the given density, without choosing another common reference measure.

[Chinese original](./imp.total-variation-basics.md)
