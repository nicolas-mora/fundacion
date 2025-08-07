import { Component, inject, OnInit } from '@angular/core';
import { Card } from '@components/card/card';
import { Footer } from '@components/footer/footer';
import { Header } from '@components/header/header';
import { HomeMapper } from '@services/home-mapper';
import { Rescued } from 'src/app/core/interfaces/rescued-data';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, Card],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  private readonly service = inject(HomeMapper);

  rescued: Rescued[] = [];

  ngOnInit(): void {
    this.service.getRescued().subscribe(res => this.rescued = res);
  }
}
