// Publication data shared by index.html (latest three) and publications.html (full list).
// Keep entries ordered newest first; the homepage shows the first three.
// Authors starting with "Xiaoyu Zhang" are highlighted automatically.
const PUBLICATIONS = [
    {
        year: 2027,
        title: 'Where Agent Frameworks Fall Short: Examining Functional Challenges and Usability Concerns',
        link: 'https://arxiv.org/abs/2602.21806',
        authors: ['Xinxue Zhu', 'Yanzhou Mu', 'Xiaoyu Zhang*', 'Tianlin Li', 'Chao Shen', 'Chunrong Fang', 'Yang Liu', 'Juan Zhai'],
        type: 'conference',
        venueFull: 'IEEE/ACM International Conference on Software Engineering',
        venue: 'ICSE 2027',
        rank: 'CCF A',
        note: 'Corresponding',
        image: 'resource/pubs/Zhu2027ICSE.png',
        imageCaption: 'Fig. 2: Workflow of Our Four-phase Empirical Methodology'
    },
    {
        year: 2027,
        title: 'EVOTEST: Self-Evolving Agent for Test Suite Generation with Repository Context',
        link: 'https://arxiv.org/abs/2612.42872',
        authors: ['Shuai Liu', 'Chang Sun', 'Xiaoyu Zhang*', 'Ruite Fei', 'Chenwei Tian', 'Tianlin Li', 'Weisong Sun', 'Chao Shen'],
        type: 'conference',
        venueFull: 'IEEE/ACM International Conference on Software Engineering',
        venue: 'ICSE 2027',
        rank: 'CCF A',
        note: 'Corresponding',
        image: 'resource/pubs/Liu2027ICSE.svg',
        imageCaption: 'Fig. 3: Overview of EvoTest Workflow'
    },
    {
        year: 2026,
        title: 'Not as Sweet by Another Name: An Empirical Study of Format Robustness in LLM Document Workflows',
        link: 'https://arxiv.org/pdf/2607.27648',
        authors: ['Xiaoyu Zhang', 'Xianyun Cheng', 'Tianlin Li', 'Yuwei Zheng', 'Yue Yang', 'Yang Liu'],
        type: 'conference',
        venueFull: 'IEEE/ACM International Conference on Automated Software Engineering',
        venue: 'ASE 2026',
        rank: 'CCF A',
        image: 'resource/pubs/Zhang2026ASE.png',
        imageCaption: 'Figure 2: Overview of the Testing Framework'
    },
    {
        year: 2026,
        title: 'False Friends in the Shell: Unveiling the Emoticon Semantic Confusion in Large Language Models',
        link: 'https://arxiv.org/abs/2601.07885',
        authors: ['Weipeng Jiang (Equal Contribution)', 'Xiaoyu Zhang', 'Juan Zhai', 'Shiqing Ma', 'Chao Shen', 'Yang Liu'],
        type: 'conference',
        venueFull: 'Annual Meeting of the Association for Computational Linguistics',
        venue: 'ACL 2026',
        rank: 'CCF A',
        note: 'Oral'
    },
    {
        year: 2026,
        title: 'COPILOT: Controlling Fine-grained Provider Preference in LLM Recommendations',
        link: 'https://aclanthology.org/2026.emnlp-main.1402/',
        authors: ['Xiaoyu Zhang', 'Yimin Ding (Equal Contribution)', 'Qingshuang Bao', 'Chenhao Lin', 'Chao Shen', 'Bo Yang', 'Yang Liu'],
        type: 'conference',
        venueFull: 'Conference on Empirical Methods in Natural Language Processing',
        venue: 'EMNLP 2026',
        rank: 'CCF B'
    },
    {
        year: 2026,
        title: 'Bugs in Modern LLM Agent Frameworks: An Empirical Study',
        link: 'https://doi.org/10.1145/3803437.3805536',
        authors: ['Xinxue Zhu', 'Jiacong Wu', 'Xiaoyu Zhang', 'Tianlin Li', 'Yanzhou Mu', 'Juan Zhai', 'Chao Shen', 'Chunrong Fang', 'Yang Liu'],
        type: 'conference',
        venueFull: 'ACM International Conference on the Foundations of Software Engineering',
        venue: 'FSE 2026',
        rank: 'CCF A'
    },
    {
        year: 2026,
        title: 'Unveiling the Potential of Diffusion Large Language Models in Software Engineering Tasks: An Empirical Study',
        link: 'https://doi.org/10.1145/3786582.3786842',
        authors: ['Jingyao Zhang', 'Tianlin Li', 'Xiaoyu Zhang', 'Qiang Hu', 'Bin Shi'],
        type: 'conference',
        venueFull: 'IEEE/ACM International Conference on Software Engineering',
        venue: 'ICSE 2026',
        rank: 'CCF A'
    },
    {
        year: 2026,
        title: 'CodeChemist: Test-Time Scaling for Low-Resource Code Generation via Functional Knowledge Transfer',
        link: 'https://arxiv.org/abs/2510.00501',
        authors: ['Kaixin Wang', 'Tianlin Li', 'Xiaoyu Zhang', 'Aishan Liu', 'Xianglong Liu', 'Ziqi Liu', 'Zhiqiang Zhang', 'Jun Zhou', 'Bin Shi'],
        type: 'conference',
        venueFull: 'International Conference on Machine Learning',
        venue: 'ICML 2026',
        rank: 'CCF A'
    },
    {
        year: 2026,
        title: 'Vul-CTG: A Multimodal Framework for Software Vulnerability Detection via Code Text and Graph Integration',
        link: 'https://doi.org/10.1109/TIFS.2026.3695431',
        authors: ['Shuai Liu', 'Yi Zheng', 'Hongda Chen', 'Qian Li', 'Xinlei He', 'Xiaoyu Zhang', 'Chenhao Lin', 'Chao Shen'],
        type: 'journal',
        venueFull: 'IEEE Transactions on Information Forensics and Security',
        venue: 'TIFS 2026',
        rank: 'CCF A'
    },
    {
        year: 2026,
        title: 'Weaponizing the Commons: A Taxonomy and Detection Framework of Abuse on GitHub',
        link: 'https://arxiv.org/abs/2604.17909',
        authors: ['Yuli Cheng', 'Xiaoyu Zhang', 'Jiongchi Yu', 'Shiqing Ma', 'Chao Shen', 'Yang Liu'],
        type: 'workshop',
        venueFull: 'JAWs Workshop, co-located with the IEEE/ACM International Conference on Software Engineering',
        venue: 'JAWs@ICSE 2026'
    },
    {
        year: 2025,
        title: 'The Invisible Hand: Unveiling Provider Bias in Large Language Models for Code Generation',
        link: './papers/Zhang2025ACL.pdf',
        authors: ['Xiaoyu Zhang', 'Juan Zhai', 'Shiqing Ma', 'Qingshuang Bao', 'Weipeng Jiang', 'Qian Wang', 'Chao Shen', 'Yang Liu'],
        type: 'conference',
        venueFull: 'Annual Meeting of the Association for Computational Linguistics',
        venue: 'ACL 2025',
        rank: 'CCF A'
    },
    {
        year: 2025,
        title: 'JailGuard: A Universal Detection Framework for Prompt-based Attacks on LLM Systems',
        link: './papers/Zhang2025TOSEM.pdf',
        authors: ['Xiaoyu Zhang', 'Cen Zhang', 'Tianlin Li', 'Yihao Huang', 'Xiaojun Jia', 'Ming Hu', 'Jie Zhang', 'Yang Liu', 'Shiqing Ma', 'Chao Shen'],
        type: 'journal',
        venueFull: 'ACM Transactions on Software Engineering and Methodology',
        venue: 'TOSEM 2025',
        rank: 'CCF A'
    },
    {
        year: 2025,
        title: 'CITADEL: Context Similarity Based Deep Learning Framework Bug Finding',
        link: './papers/Zhang2025TOSEM-1.pdf',
        authors: ['Xiaoyu Zhang', 'Juan Zhai', 'Shiqing Ma', 'Shiwei Wang', 'Chao Shen'],
        type: 'journal',
        venueFull: 'ACM Transactions on Software Engineering and Methodology',
        venue: 'TOSEM 2025',
        rank: 'CCF A'
    },
    {
        year: 2025,
        title: 'Deep Learning Library Testing: Definition, Methods and Challenges',
        link: './papers/Zhang2025CSUR.pdf',
        authors: ['Xiaoyu Zhang', 'Weipeng Jiang', 'Chao Shen', 'Qi Li', 'Qian Wang', 'Chenhao Lin', 'Xiaohong Guan'],
        type: 'journal',
        venueFull: 'ACM Computing Surveys',
        venue: 'CSUR 2025',
        rank: 'JCR Q1'
    },
    {
        year: 2025,
        title: 'STAFF: Speculative Coreset Selection for Task-Specific Fine-tuning',
        link: './papers/Zhang2025ICLR.pdf',
        authors: ['Xiaoyu Zhang', 'Juan Zhai', 'Shiqing Ma', 'Chao Shen', 'Tianlin Li', 'Weipeng Jiang', 'Yang Liu'],
        type: 'conference',
        venueFull: 'International Conference on Learning Representations',
        venue: 'ICLR 2025',
        rank: 'CCF A'
    },
    {
        year: 2024,
        title: 'DREAM: Debugging and Repairing AutoML Pipelines',
        link: './papers/Zhang2024TOSEM.pdf',
        authors: ['Xiaoyu Zhang', 'Juan Zhai', 'Shiqing Ma', 'Xiaohong Guan', 'Chao Shen'],
        type: 'journal',
        venueFull: 'ACM Transactions on Software Engineering and Methodology',
        venue: 'TOSEM 2024',
        rank: 'CCF A'
    },
    {
        year: 2024,
        title: 'An Automated Monitoring and Repairing System for DNN Training',
        link: './papers/Zhang2024TDSC.pdf',
        authors: ['Xiaoyu Zhang', 'Chao Shen', 'Shiqing Ma', 'Juan Zhai', 'Chenhao Lin'],
        type: 'journal',
        venueFull: 'IEEE Transactions on Dependable and Secure Computing',
        venue: 'TDSC 2024',
        rank: 'CCF A'
    },
    {
        year: 2024,
        title: 'Efficient DNN-Powered Software with Fair Sparse Models',
        link: './papers/Gao2024ISSTA.pdf',
        authors: ['Xuanqi Gao', 'Weipeng Jiang', 'Juan Zhai', 'Shiqing Ma', 'Xiaoyu Zhang', 'Chao Shen'],
        type: 'conference',
        venueFull: 'ACM SIGSOFT International Symposium on Software Testing and Analysis',
        venue: 'ISSTA 2024',
        rank: 'CCF A'
    },
    {
        year: 2024,
        title: 'COSTELLO: Contrastive Testing for Embedding-Based Large Language Model as a Service Embeddings',
        link: './papers/Jiang2024FSE.pdf',
        authors: ['Weipeng Jiang', 'Juan Zhai', 'Shiqing Ma', 'Xiaoyu Zhang', 'Chao Shen'],
        type: 'conference',
        venueFull: 'ACM International Conference on the Foundations of Software Engineering',
        venue: 'FSE 2024',
        rank: 'CCF A'
    },
    {
        year: 2023,
        title: 'Seed Selection for Testing Deep Neural Networks',
        link: './papers/Zhi2023TOSEM.pdf',
        authors: ['Yuhan Zhi', 'Xiaofei Xie', 'Chao Shen', 'Jun Sun', 'Xiaoyu Zhang', 'Xiaohong Guan'],
        type: 'journal',
        venueFull: 'ACM Transactions on Software Engineering and Methodology',
        venue: 'TOSEM 2023',
        rank: 'CCF A'
    },
    {
        year: 2022,
        title: 'The Testing and Repairing Methods for Machine Learning Model Security',
        link: 'https://doi.org/10.12263/DZXB.20220821',
        authors: ['Xiaoyu Zhang', 'Chao Shen', 'Chenhao Lin', 'Qian Li', 'Qian Wang', 'Qi Li', 'Xiaohong Guan'],
        type: 'journal',
        venue: 'Acta Electronica Sinica 2022'
    },
    {
        year: 2021,
        title: 'AUTOTRAINER: An Automatic DNN Training Problem Detection and Repair System',
        link: './papers/Zhang2021ICSE.pdf',
        authors: ['Xiaoyu Zhang', 'Juan Zhai', 'Shiqing Ma', 'Chao Shen'],
        type: 'conference',
        venueFull: 'IEEE/ACM International Conference on Software Engineering',
        venue: 'ICSE 2021',
        rank: 'CCF A'
    },
    {
        year: 2020,
        title: 'Audee: Automated Testing for Deep Learning Frameworks',
        link: './papers/Guo2020ASE.pdf',
        authors: ['Qianyu Guo', 'Xiaofei Xie', 'Yi Li', 'Xiaoyu Zhang', 'Yang Liu', 'Xiaohong Li', 'Chao Shen'],
        type: 'conference',
        venueFull: 'IEEE/ACM International Conference on Automated Software Engineering',
        venue: 'ASE 2020',
        rank: 'CCF A'
    }
];

(function () {
    function escapeText(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderAuthors(authors) {
        return authors.map(function (name) {
            const match = /^(Xiaoyu Zhang\*?)(.*)$/.exec(name);
            if (match) {
                return '<strong><em>' + escapeText(match[1]) + '</em></strong>' + escapeText(match[2]);
            }
            return escapeText(name);
        }).join(', ');
    }

    // compact: short venue as on the original homepage list; otherwise full venue name.
    function renderVenue(pub, compact) {
        let html = '<strong>' + escapeText(pub.venue) + '</strong>';
        if (compact) {
            html = escapeText(pub.venue);
        } else if (pub.venueFull) {
            const prefix = pub.type === 'conference' ? 'In Proceedings of the ' : '';
            html = prefix + escapeText(pub.venueFull) + ' (' + html + ')';
        }
        if (pub.note) {
            html += ' <span class="pub-note">(' + escapeText(pub.note) + ')</span>';
        }
        if (pub.rank) {
            html += ' <span class="pub-rank">' + escapeText(pub.rank) + '</span>';
        }
        return html;
    }

    function renderContent(pub, compact) {
        const link = escapeText(pub.link);
        return '<div class="pub-content">' +
            '<h3>' +
                '<a href="' + link + '" target="_blank" class="pdf-icon">📄</a>' +
                '<a href="' + link + '" target="_blank">' + escapeText(pub.title) + '</a>' +
            '</h3>' +
            '<p class="pub-authors">' + renderAuthors(pub.authors) + '</p>' +
            '<p class="pub-venue">' + renderVenue(pub, compact) + '</p>' +
        '</div>';
    }

    function renderCard(pub) {
        let thumb = '';
        if (pub.image) {
            const caption = pub.imageCaption || pub.title;
            thumb = '<a href="' + escapeText(pub.image) + '" class="pub-thumb" target="_blank"' +
                ' data-title="' + escapeText(pub.title) + '" data-caption="' + escapeText(caption) + '"' +
                ' title="Enlarge figure" aria-label="Enlarge figure: ' + escapeText(pub.title) + '">' +
                '<img src="' + escapeText(pub.image) + '" alt="' + escapeText(caption) + '" loading="lazy">' +
            '</a>';
        }
        return '<article class="pub-card' + (pub.image ? '' : ' no-thumb') + '">' + thumb + renderContent(pub, true) + '</article>';
    }

    function renderYearGroups(pubs) {
        const years = [];
        const groups = {};
        pubs.forEach(function (pub) {
            if (!groups[pub.year]) {
                groups[pub.year] = [];
                years.push(pub.year);
            }
            groups[pub.year].push(pub);
        });
        return years.map(function (year) {
            return '<div class="pub-year-group">' +
                '<h3 class="pub-year-heading" id="year-' + year + '">' + year + '</h3>' +
                groups[year].map(function (pub) {
                    return '<div class="pub-entry">' + renderContent(pub, false) + '</div>';
                }).join('') +
            '</div>';
        }).join('');
    }

    const recent = document.getElementById('recent-publications');
    if (recent) {
        const limit = parseInt(recent.getAttribute('data-limit'), 10) || 3;
        recent.innerHTML = PUBLICATIONS.slice(0, limit).map(renderCard).join('');
    }

    const fullList = document.getElementById('publication-list');
    if (fullList) {
        fullList.innerHTML = renderYearGroups(PUBLICATIONS);
    }

    // Figure lightbox for publication thumbnails
    const thumbs = document.querySelectorAll('.pub-thumb');
    if (!thumbs.length) {
        return;
    }

    const lightbox = document.createElement('div');
    lightbox.className = 'pub-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.innerHTML =
        '<div class="pub-lightbox-inner">' +
            '<button type="button" class="pub-lightbox-close" title="Close" aria-label="Close">&times;</button>' +
            '<img class="pub-lightbox-img" alt="">' +
            '<p class="pub-lightbox-caption"></p>' +
        '</div>';
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.pub-lightbox-img');
    const lightboxCaption = lightbox.querySelector('.pub-lightbox-caption');
    const closeButton = lightbox.querySelector('.pub-lightbox-close');
    let lastTrigger = null;

    function openLightbox(trigger) {
        lastTrigger = trigger;
        lightboxImg.src = trigger.getAttribute('href');
        lightboxImg.alt = trigger.getAttribute('data-caption') || '';
        lightboxCaption.innerHTML = '<strong>' + escapeText(trigger.getAttribute('data-title') || '') + '</strong><br>' +
            escapeText(trigger.getAttribute('data-caption') || '');
        lightbox.setAttribute('aria-label', trigger.getAttribute('data-title') || 'Figure');
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('pub-lightbox-active');
        closeButton.focus();
    }

    function closeLightbox() {
        if (!lightbox.classList.contains('open')) {
            return;
        }
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('pub-lightbox-active');
        lightboxImg.removeAttribute('src');
        if (lastTrigger) {
            lastTrigger.focus();
        }
    }

    thumbs.forEach(function (thumb) {
        thumb.addEventListener('click', function (event) {
            event.preventDefault();
            openLightbox(thumb);
        });
    });

    closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeLightbox();
        }
    });
})();
