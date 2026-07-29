/// <reference types="jasmine" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { of, throwError } from 'rxjs';
import { PokemonService } from '../../../services/pokemon/pokemon.service';
import { PokemonDetailPage } from './pokemon-detail.page';

describe('PokemonDetailPage', () => {
  let component: PokemonDetailPage;
  let fixture: ComponentFixture<PokemonDetailPage>;
  let pokemonServiceSpy: jasmine.SpyObj<PokemonService>;

  beforeEach(async () => {
    pokemonServiceSpy = jasmine.createSpyObj<PokemonService>('PokemonService', [
      'getById',
    ]);

    pokemonServiceSpy.getById.and.returnValue(
      of({
        id: 25,
        image: 'pikachu.png',
        name: 'pikachu',
        height: 4,
        weight: 60,
        types: ['electric'],
      })
    );

    await TestBed.configureTestingModule({
      imports: [PokemonDetailPage],
      providers: [
        provideRouter([]),
        { provide: PokemonService, useValue: pokemonServiceSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '25' }),
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonDetailPage);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load the selected pokemon', () => {
    fixture.detectChanges();

    expect(pokemonServiceSpy.getById).toHaveBeenCalledWith(25);
    expect(component.isLoading).toBeFalse();
    expect(component.errorMessage).toBe('');
    expect(component.pokemon?.name).toBe('pikachu');
  });

  it('should show an error when the request fails', () => {
    pokemonServiceSpy.getById.and.returnValue(
      throwError(() => new Error('request failed'))
    );

    fixture.detectChanges();

    expect(component.isLoading).toBeFalse();
    expect(component.pokemon).toBeNull();
    expect(component.errorMessage).toContain('No pudimos cargar');
  });
});
